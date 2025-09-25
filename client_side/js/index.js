const username_form = document.getElementById("username_form"); // Whole username form
const join_chat_button = document.getElementById("join_chat_button"); // Join chat button!
const error_box = document.getElementById("error_box"); // Error display box

// Just a delay function
const delay_time = (delay_time) =>{
    return new Promise((resolve, reject) =>{
        setTimeout(() =>{
            resolve()
        }, delay_time);
    });

}

// Function to clear error box
const clear_error_box = async (error_box) =>{
    await delay_time(2000);
    error_box.textContent = "";
    return;

}

// Event listener on form submission
username_form.addEventListener("submit", async (event) =>{
    event.preventDefault(); //  Prevent default submission

    const username = document.getElementById("username").value.trim(); // Get username and trim

    // Data to be sent to server
    const data = {
        username: username
    
    }
    // If the username is empty
    if(data.username === ""){
        const debug_message = "Username required!";

        error_box.style.color = "#ff4c4c"; // Bright red
        error_box.textContent = debug_message
        
        await clear_error_box(error_box); // Clear error box
        return;

    }

    const debug_message = "Sending username to server...";
    error_box.style.color = "#39ff14"; // Neon green
    error_box.textContent = debug_message;

    await clear_error_box(error_box); // Clear error box
    

    // Talk to server
    const talk_to_server = async () =>{
        try{
            const post_data = await fetch("/accept_user", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            // If the fetch request is not ok
            if(!post_data.ok){
                const response = await post_data.json(); // Await json response/
                const debug_message = response.message;

                // Debug
                await delay_time(2000); // For delay await text clearance
                error_box.style.color = "#ff4c4c";
                error_box.textContent = debug_message;

                await clear_error_box(error_box); // Clear error box
                return;

            }
            
            // Else 
            const response = await post_data.json();
            const debug_message = response.message;
            const accepted_user = response.username;

            // Store accepted user in session
            sessionStorage.setItem("accepted_user", accepted_user);

            // Debug
            await delay_time(2000); // For delay await text clearance
            error_box.style.color = "#39ff14";
            error_box.textContent = debug_message;

            await clear_error_box(error_box); // Clear error box
            username_form.reset(); // And reset form

            await delay_time(1000); // Delay befor redirect
            window.location.href = "/chathub"; // Redirect to the chat Hub

            return;


        }
        catch(error){
            await delay_time(2000); // For delay await text clearance

            // Debug
            const debug_message = `Opps an error occured: ${error.message}`;
            error_box.style.color = "#ff4c4c";
            error_box.textContent = debug_message;
            await clear_error_box(error_box); // Clear error box
            return;

        }
    }

    talk_to_server();

})
