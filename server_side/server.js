const express = require("express");
const app = express(); // Use express framework
const dotenv = require("dotenv").config(); // Use dotenv to manage environment variables
const path = require("path");
const port = process.env.PORT || 9000; // Use port from env variables or default to 9000

app.use(express.static(path.join(__dirname, "../client_side"))) // Use static file from client side on request

// Routes
// Root request
app.get("/", (req, res) =>{
    return res.sendFile(path.join(__dirname, "../client_side/index.html"));  
});

// On invalid request
app.use(() =>{
    return res.sendFile(path.join(__dirname, "../client_side/404.html"));
});

// Start server
app.listen(port, () =>{
    console.log("Server live on port " + port);
});