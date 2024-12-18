const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Request = require("../models/Request")
//const sendEmail = require("../api/email/sendEmail")

const signUp = async (request, response) => {
  const user = request.body;
  try {
    const foundUser = await User.findOne({ email: user.email });
    if (foundUser) {
      response.status(400).json({ message: "user already exist" });
    } else {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt)
        const newUser = new User({...user, role:'user'});
        console.log(`${newUser}`);
        await newUser.save();
        response
            .status(200)
            .json({ user: newUser, message: " user successfully added" });
        //await sendEmail(user.email, "testing", "thank tou for testing")
    }
  } catch (error) {
    console.error(error);
    response.status(500).json({ message: "Error on adding user"});
  }
};

const dotenv = require("dotenv");
dotenv.config();

const logIn = async (req, res) =>{
    const {email, password} = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
          return res.status(404).json({ message: 'User not registered' });
        }
    
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
          return res.status(401).json({ message: 'Wrong Password' });
        }
    
        const token = jwt.sign({ id: user._id , role: user.role}, process.env.JWT_SECRET);
    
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
  var {name, oldPassword, newPassword} = req.body;

  try{
    const user = await User.findById(id);

    if(!user){
      return res.status(404).json({message: "User not found."})
    }
    if(oldPassword && newPassword){
      const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
      if (!isPasswordValid) {
        return res.status(406).json({ message: 'Wrong Password' });
      }else {
        const salt = await bcrypt.genSalt(10);
        newPassword = await bcrypt.hash(newPassword, salt);
        await User.findByIdAndUpdate(id, {$set: {password: newPassword}});
      }
    }
    if(name){
      console.log(name)
      await User.findByIdAndUpdate(id, {$set: {name: name}})
    }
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
            return res.status(400).json({"message": "User not found"})
        }
        return res.status(200).json({"message": "User deleted", "user": user})
    }catch(error){
        console.log(`Error: ${error}`)
        return res.status(500).json({"message": "Error on deleting user"})
    }
        
};

const updateBalance = async(req, res) => {
    var {operation} = req.body;
    var userId = req.user.id;
    try{
        var user = await User.findById(userId)
        if(!user){
            res.status(400).json({"message": "User not found"})
        }else{
            var balance = user.balance
            console.log(user)
            await User.updateOne(
                {"_id": userId},
                {$set: {balance: (balance + operation)}}
            )
            res.status(200).json({"message": "Balance updated"})
        }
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
    if(requests && requests.length > 0){
      return res.status(200).json({message: "Requests retrieved successfully.", requests: requests})
    }else {
      return res.status(404).json({message: "No requests found."})
    }
  }catch(error){
    console.log(`---Error--- ${error}`);
    res.status(500).json({message: "Error on retrieving requests."})
  }
}
module.exports = { signUp, logIn, getInfo, updateInfo, deleteUser, updateBalance, submitRequest, getRequests};