const express = require("express");

const app = express();

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.send("My server is running successfully!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    message: "Server is working"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});