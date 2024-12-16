const express = require("express");
const cors = require("cors")
const userRoute = require("./Routes/userRoute");
const adminRoute = require("./Routes/adminRoute")
const expenseRoute = require("./Routes/expenseRoute")
const connectDb = require("./Configuration/connectDb.js");
const path = require('path')

const app = express();

const dotenv = require("dotenv");
dotenv.config();
const port = process.env.PORT;
app.use(cors())

connectDb();
app.listen(port, (error) => {
  if (error) {
    console.log("Server Failed");
  } else {
    console.log(`server is running on port ${port}`);
  }
});
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use("/api", userRoute);
app.use("/api", adminRoute)
app.use("/api", expenseRoute)