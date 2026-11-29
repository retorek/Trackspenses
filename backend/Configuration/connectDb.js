const dotenv = require("dotenv");
dotenv.config();
const url = process.env.URL;
const mongoose = require("mongoose");

// Returns true when connected, false otherwise (the caller decides what to do)
const connectDb = async () => {
  try {
    await mongoose.connect(url);
    console.log("Connected to MongoDB Atlas successfully.");
    return true;
  } catch (error) {
    console.error("Connection to MongoDB Atlas failed:", error);
    return false;
  }
};
module.exports = connectDb;
