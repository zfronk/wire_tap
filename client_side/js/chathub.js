const username = sessionStorage.getItem("accepted_user");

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

