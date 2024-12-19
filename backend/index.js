const express = require("express");

const cors = require("cors");

const userRoute = require("./Routes/userRoute");

const adminRoute = require("./Routes/adminRoute");

const expenseRoute = require("./Routes/expenseRoute");

const connectDb = require("./Configuration/connectDb.js");

const path = require('path');

const { exec } = require('child_process'); // Import exec to run Python scripts

 

const app = express();

 

const dotenv = require("dotenv");

dotenv.config();

const port = process.env.PORT;

 

app.use(cors());

app.use(express.json());

connectDb();




// Chatbot route

app.post('/api/chat', (req, res) => {

  const userInput = req.body.message;

 

  // Run chatbot.py with user input

  const command = `python python/chatbot.py "${userInput}"`;  

 

  exec(command, (error, stdout, stderr) => {

    if (error) {

      console.error(`Error running chatbot: ${error.message}`);

      return res.status(500).send("Internal server error");

    }

 

    if (stderr) {

      console.error(`Chatbot stderr: ${stderr}`);

    }

 

    res.send(stdout.trim());  // Send chatbot response back to frontend

  });

});

 

// Start server

app.listen(port, (error) => {

  if (error) {

    console.log("Server Failed");

  } else {

    console.log(`Server is running on port ${port}`);

  }

});

 

// Static file serving

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

 

// Routes

app.use("/api", userRoute);

app.use("/api", adminRoute);

app.use("/api", expenseRoute);