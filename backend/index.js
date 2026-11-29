const express = require("express");
const cors = require("cors");
const path = require("path");
const { execFile } = require("child_process"); // execFile runs a program WITHOUT a shell (no injection)
const dotenv = require("dotenv");

dotenv.config();

const userRoute = require("./Routes/userRoute");
const adminRoute = require("./Routes/adminRoute");
const expenseRoute = require("./Routes/expenseRoute");
const connectDb = require("./Configuration/connectDb.js");
const isAuth = require("./middleware/isAuth");

// Fail early with a clear message if the configuration is incomplete
["PORT", "URL", "JWT_SECRET"].forEach((name) => {
  if (!process.env[name]) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
});

const app = express();
const port = process.env.PORT;

// Only the frontend origin may call the API (defaults to the React dev server)
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json());

// Chatbot route (authenticated users only)
app.post("/api/chat", isAuth, (req, res) => {
  const userInput = req.body.message;

  // Validate the message: non-empty string with a sane length
  if (typeof userInput !== "string" || !userInput.trim() || userInput.length > 500) {
    return res.status(400).send("Invalid message");
  }

  // The message is passed as a plain argument, never interpreted by a shell.
  // The folder is named "Python" in the repository (case matters on Linux).
  const script = path.join(__dirname, "Python", "chatbot.py");

  execFile("python", [script, userInput], { timeout: 60000 }, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error running chatbot: ${error.message}`);
      return res.status(500).send("Internal server error");
    }

    if (stderr) {
      console.error(`Chatbot stderr: ${stderr}`);
    }

    res.send(stdout.trim()); // Send chatbot response back to frontend
  });
});

// Static file serving
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api", userRoute);
app.use("/api", adminRoute);
app.use("/api", expenseRoute);

// Connect to the database first, then start the server.
// If the database is unreachable the server does not start.
connectDb().then((connected) => {
  if (!connected) {
    process.exit(1);
  }
  const server = app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
  // Errors such as "port already in use" are emitted on the server object
  server.on("error", (error) => {
    console.error("Server Failed:", error.message);
    process.exit(1);
  });
});
