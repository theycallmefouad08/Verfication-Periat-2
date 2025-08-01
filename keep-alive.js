
const express = require("express");
const app = express();

// Basic route to keep the server alive
app.get("/", (req, res) => {
  res.send("✅ Bot 24/7 is Running!");
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ 
    status: "online", 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Start server on port 3000
const server = app.listen(3000, "0.0.0.0", () => {
  console.log("Bot is online on port 3000");
});

module.exports = server;
