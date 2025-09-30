const express = require("express");
const http = require("http"); // Sockets need raw http
const socketio = require("socket.io");
const app = express(); // Use express framework


const server = http.createServer(app); // Use app to handle routes ... express handler
const io = new socketio.Server(server); // Process web sockets on the given port!

const dotenv = require("dotenv").config(); // Use dotenv to manage environment variables
const path = require("path");
const port = process.env.PORT || 9000; // Use port from env variables or default to 9000

let users_online = 0;

app.use(express.static(path.join(__dirname, "../client_side"))) // Use static file from client side on request
app.use(express.json()); // Accept json content form client

// Handle web sockets connections
io.on("connection", (socket) =>{

    let connected_user;
    users_online++; // Increment users online

    // Show all online users
    io.emit("users_online", users_online);
    
    // Listen for user connections
    socket.on("user_connected", (data) =>{

        // Attach the socket.username to the global connected user
        connected_user = socket.username;
        connected_user = data.username;

        console.log(`${connected_user} connected to chat!`);
    
        // Broadcast to every user online  expect for the given user...
        socket.broadcast.emit("show_connected_users", data.message);
    });

    // Listen to user messages
    socket.on("message_sent", (data) =>{
        // Broadcast to all clients
        io.emit("retreive_message_sent", data);

    });

    socket.on("disconnect", ()=>{
        const disconnection_message = `${connected_user} disconnected from chat!`;
        console.log(disconnection_message);

        users_online--; // Decrement users online one leave

        // Show all
        io.emit("users_online", users_online);

        // Send to all remaining sockets
        socket.broadcast.emit("disconnected_user", disconnection_message);
    });

});


// Routes
// Root request
app.get("/", (req, res) =>{
    return res.sendFile(path.join(__dirname, "../client_side/html/index.html"));  
});

app.post("/accept_user", (req, res) =>{
    try{
        const data = req.body;

        // If no username or username is empty
        if(!data.username || data.username.trim() === ""){
            // Bad request
            return res.status(400).json({
                status: "Error",
                message: "Username required!"

            });

        }

        // Else if valid username
        return res.status(200).json({
            status: "Success",
            message: "Username accepted!",
            username: data.username.trim()

        });

    }
    catch(error){
        res.status(500).json({
            status:  "Error",
            message: "Server error: " + error.message
        })
    }
})

app.get("/chathub", (req, res) =>{
    return res.sendFile(path.join(__dirname, "../client_side/html/chathub.html"));

});


// On invalid request
app.use((req, res) =>{
    return res.status(404).sendFile(path.join(__dirname, "../client_side/html/404.html"));
});


// Start server
server.listen(port, ()=>{
    console.log("Server running on " + port);
})