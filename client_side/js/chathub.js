const username = sessionStorage.getItem("accepted_user");
const send_message_form = document.getElementById("send_message_form");
const error_box = document.getElementById("error_box");
const send_message_button = document.getElementById("send_message_button");
const chat_window = document.getElementById("chat_window");
const socket = io(); // Enable sockets connetion on the same port...

// On connection
socket.on("connect", ()=>{
    const connection_string = {
        message: `${username} connected to chat!`,
        username: username
    }

    const you_connected_string = `You connected to chat!`;
    const you_connected_string_elem = document.createElement("p");

    you_connected_string_elem.classList.add("connection_string");
    you_connected_string_elem.textContent = you_connected_string;
    chat_window.appendChild(you_connected_string_elem);
    
    socket.emit("user_connected", connection_string); // Send the connection string to the server

});

// Listen to server for show connected users events to all connected except for the given client
socket.on("show_connected_users", (data) =>{
    const connection_string_elem = document.createElement("p"); // P element to hold string
    connection_string_elem.textContent = data;
    connection_string_elem.classList.add("connection_string");

    chat_window.appendChild(connection_string_elem);

});

// Now retrieve the data sent... 
socket.on("retreive_message_sent", (data) =>{
    const div_elem = document.createElement("div"); // Whole message container
    const user_message_elem = document.createElement("p"); // Message only
    const user_nickname_elem = document.createElement("p"); // Nickname only
    
    // Nickname
    user_nickname_elem.textContent = `${data.username}: `;
    user_nickname_elem.classList.add("user_nickname"); // css

    // Message only
    user_message_elem.textContent = `${data.message}`;
    user_message_elem.classList.add("user_message"); // css

    // Append
    div_elem.appendChild(user_nickname_elem);
    div_elem.appendChild(user_message_elem);

    div_elem.classList.add("whole_message_container");
    chat_window.appendChild(div_elem);



});

// On disconnnection
socket.on("disconnected_user", (data) =>{
    const disconnected_string_elem = document.createElement("p"); // P element to hold string
    disconnected_string_elem.textContent = data;
    disconnected_string_elem.classList.add("disconnected_string");

    chat_window.appendChild(disconnected_string_elem);

});

// Function to overwrite welcome text
const overwrite_welcometext = () =>{
    // If user available overwrite welcome text
    if(username){
        const welcome_text = document.getElementById("welcome_text");

        welcome_text.textContent = `Hey there ${username}, welcome to WireTap chatHub!`;
        return;

    }

}

overwrite_welcometext();

// Delay execution
const delay_execution = (time) =>{
    return new Promise((resolve, reject) =>{
        setTimeout(() =>{
            resolve();
        }, time);
    });
}

// Function to clear output
const clear_input = async (error_box, send_message_button) =>{
    await delay_execution(2000);
    error_box.textContent = ""; // Clear
    
    if(send_message_button.disabled === true){
        send_message_button.disabled = false;

    }

    return;
}

// Grab input from the message box and append to chat
send_message_form.addEventListener("submit",  async (event) =>{
    event.preventDefault(); // Prevent default submission

    // Take input
    const message = document.getElementById("message_input").value.trim();
    send_message_button.disabled = true;


    // If empty or false on submission
    if(!message || message === ""){
        const debug_message = "Message cannot be empty!";

        error_box.style.color = "#ff4c4c";
        error_box.textContent = debug_message;

        await clear_input(error_box, send_message_button);
        return; // Exit function


    }

    // Else append
    // Object data
    const data_to_send = {
        username: username,
        message: message
    }

    // Now we send the data to all server...
    socket.emit("message_sent", data_to_send);

    await delay_execution(2000);
    send_message_form.reset();
    send_message_button.disabled = false;
    return;




});


