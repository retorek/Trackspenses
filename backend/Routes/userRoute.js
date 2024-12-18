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
userRoute.post("/signUp", signUp);
userRoute.post("/logIn", logIn);
userRoute.get("/users/me", isAuth, getInfo);
userRoute.put("/users/me", isAuth, updateInfo);
userRoute.delete("/users", isAuth, deleteUser);
userRoute.put("/users/updateBalance", isAuth, updateBalance);
userRoute.post("/users/request", isAuth, upload.single('file'), submitRequest);
userRoute.get("/users/request", isAuth, getRequests)
module.exports = userRoute; 