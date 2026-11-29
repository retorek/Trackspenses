const express = require("express");
const userRoute = express.Router();
const {
  signUp, 
  logIn,
  getInfo,
  updateInfo,
  deleteUser,
  updateBalance,
  submitRequest,
  getRequests
} = require("../Controllers/userControllers");
const isAuth = require('../middleware/isAuth.js');
const upload = require("../middleware/upload")
// Answer upload problems (wrong type, too large) with a clear 400 message
const uploadFile = (req, res, next) =>
  upload.single('file')(req, res, (error) =>
    error ? res.status(400).json({ message: error.message }) : next()
  );
userRoute.post("/signUp", signUp);
userRoute.post("/logIn", logIn);
userRoute.get("/users/me", isAuth, getInfo);
userRoute.put("/users/me", isAuth, updateInfo);
userRoute.delete("/users", isAuth, deleteUser);
userRoute.put("/users/updateBalance", isAuth, updateBalance);
userRoute.post("/users/request", isAuth, uploadFile, submitRequest);
userRoute.get("/users/request", isAuth, getRequests)
module.exports = userRoute; 