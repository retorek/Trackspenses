const express = require("express");
const userRoute = express.Router();
const {
  getUsers,
  getUserById,
  signUp, 
  logIn,
  deleteUser,
  updateBalance,
} = require("../Controllers/userControllers");
const isAuth = require('../middleware/isAuth.js');
userRoute.get("/users", getUsers);
userRoute.get("/users/:id", getUserById)
userRoute.post("/signUp", signUp);
userRoute.post("/logIn", logIn)
userRoute.delete("/users", isAuth, deleteUser)
userRoute.put("/users/updateBalance", isAuth, updateBalance)
module.exports = userRoute;