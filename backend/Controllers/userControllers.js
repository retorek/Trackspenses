const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const getUsers = async (request, response) => {
  try {
    const users = await User.find();
    if (users && users.length > 0) {
      response.status(200).json({ users: users });
    } else {
      response.status(404).json({ msg: "No users found" });
    }
  } catch (error) {
    console.error(error);
    response.status(500).json({ message: "Error on getting users" });
  }
};
const getUserById = async (req, res) => {
    const id = req.params.id;
    try{
        const user = await User.findById(id);
        if(!user){
            res.status(400).json({"message": "User not found"})
        }else{
            res.status(200).json({"message": "User found", "User": user})
        }
    }catch(error){
        console.log(error)
        res.status(500).json({"message": "Error on finding user"})
    }
}
const signUp = async (request, response) => {
  const user = request.body;
  try {
    const foundUser = await User.findOne({ email: user.email });
    if (foundUser) {
      response.status(400).json({ message: "user already exist" });
    } else {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt)
        const newUser = new User(user);
        console.log(`${newUser}`);
        await newUser.save();
        response
            .status(200)
            .json({ user: newUser, message: " user successfully added" });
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
    
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    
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

module.exports = { getUsers, getUserById, signUp, logIn, deleteUser, updateBalance};
