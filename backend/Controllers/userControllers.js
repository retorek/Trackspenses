const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Request = require("../models/Request")
const Expense = require("../models/Expense")
const Report = require("../models/Report")

// Compares emails ignoring upper/lower case, including accounts saved before
// emails were stored in lowercase
const anyCase = { locale: 'en', strength: 2 };

const signUp = async (request, response) => {
  // Only accept the fields we expect (prevents setting role/balance from the client)
  const { email, password, name } = request.body;
  try {
    if (typeof email !== "string" || typeof password !== "string" || typeof name !== "string"
        || !email.includes("@") || password.length < 6 || !name.trim()) {
      return response.status(400).json({ message: "Invalid email, name or password (min 6 characters)." });
    }
    const foundUser = await User.findOne({ email: email.toLowerCase().trim() }).collation(anyCase);
    if (foundUser) {
      return response.status(400).json({ message: "user already exist" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const newUser = new User({ email, name: name.trim(), password: hashed, role: 'user' });
    await newUser.save();
    // Never send the password hash back
    const { password: _hidden, ...safeUser } = newUser.toObject();
    response.status(200).json({ user: safeUser, message: " user successfully added" });
  } catch (error) {
    console.error(error);
    response.status(500).json({ message: "Error on adding user"});
  }
};

const logIn = async (req, res) =>{
    const {email, password} = req.body;
    try {
        if (typeof email !== "string" || typeof password !== "string") {
          return res.status(400).json({ message: 'Email and password are required' });
        }
        // The password field is hidden by default, so ask for it explicitly here
        const user = await User.findOne({ email: email.toLowerCase().trim() }).collation(anyCase).select('+password');
        if (!user) {
          return res.status(404).json({ message: 'User not registered' });
        }
    
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
          return res.status(401).json({ message: 'Wrong Password' });
        }
    
        const token = jwt.sign({ id: user._id , role: user.role}, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }); // tokens expire
    
        res.json({
          message: 'Login successful',
          token: token,
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            balance: user.balance,
          },
        });
      } catch (error) {
        console.error('Error in login:', error);
        res.status(500).json({ message: 'Error logging in' });
      }
    };

const getInfo = async (req, res) => {
  const id = req.user.id;

  try{
    const user = await User.findById(id);
    if(!user){
      return res.status(404).json({message: "User not found."})
    }
    return res.status(200).json({message: "Information retrieved successfully.", user: user})
  }catch(error){
    console.log(`---Error--- ${error}`);
    return res.status(500).json({message: "Error on retrieving user information."})
  }
}

const updateInfo = async (req, res) => {
  const id = req.user.id;
  const {name, oldPassword, newPassword} = req.body;

  try{
    // Password is hidden by default; needed here to check the old password
    const user = await User.findById(id).select('+password');

    if(!user){
      return res.status(404).json({message: "User not found."})
    }
    if(oldPassword && newPassword){
      if(typeof newPassword !== "string" || newPassword.length < 6){
        return res.status(400).json({ message: 'New password must have at least 6 characters.' });
      }
      const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
      if (!isPasswordValid) {
        // 400 is what the frontend expects for "wrong old password"
        return res.status(400).json({ message: 'Wrong Password' });
      }
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(newPassword, salt);
    }
    if(typeof name === "string" && name.trim()){
      user.name = name.trim();
    }
    await user.save();
    // Re-read without the password hash
    const newUser = await User.findById(id)
    return res.status(200).json({message: "User information updated", user: newUser})
  }catch(error){
    console.log(`---Error--- ${error}`);
    return res.status(500).json({message: "Error on updating user information."})
  }
}

const deleteUser = async (req, res) => {
    const id = req.user.id;
    try{
        const user = await User.findByIdAndDelete(id)
        if(!user){
            return res.status(404).json({"message": "User not found"})
        }
        // Remove the data that belonged to the user so nothing is left orphaned
        await Expense.deleteMany({ userId: id });
        await Report.deleteMany({ userId: id });
        await Request.deleteMany({ userId: id });
        return res.status(200).json({"message": "User deleted"})
    }catch(error){
        console.log(`Error: ${error}`)
        return res.status(500).json({"message": "Error on deleting user"})
    }
        
};

const updateBalance = async(req, res) => {
    const {operation} = req.body;
    const userId = req.user.id;
    try{
        // Must be a real, finite number (a string would be concatenated to the balance)
        if(typeof operation !== "number" || !Number.isFinite(operation)){
            return res.status(400).json({"message": "Operation must be a valid number"})
        }
        // $inc is atomic: no lost updates when two requests arrive together
        const user = await User.findByIdAndUpdate(userId, {$inc: {balance: operation}})
        if(!user){
            return res.status(404).json({"message": "User not found"})
        }
        res.status(200).json({"message": "Balance updated"})
    }catch(error){
        console.log(error)
        res.status(500).json({"message": "Error on updating Balance."})
    }
}

const submitRequest = async(req, res) => {
  const userId = req.user.id;
  const {title, description} = req.body;
  const filePath = req.filePath;

  try{
    if(!title || !description){
      return res.status(400).json({message: "Missing informations."})
    }

    const newRequest = new Request({
      userId: userId,
      title: title,
      description: description,
      file: filePath
    })
    const request = await newRequest.save()

    return res.status(200).json({message: "Request sent successfully.", request: request})
  }catch(error){
    console.log(`---Error--- ${error}`);
    res.status(500).json({message: "Error on sending request."})
  }
}

const getRequests = async (req, res) => {
  const userId = req.user.id;

  try{
    const requests = await Request.find({userId: userId})
    return res.status(200).json({message: "Requests retrieved successfully.", requests: requests})
  }catch(error){
    console.log(`---Error--- ${error}`);
    res.status(500).json({message: "Error on retrieving requests."})
  }
}
module.exports = { signUp, logIn, getInfo, updateInfo, deleteUser, updateBalance, submitRequest, getRequests};