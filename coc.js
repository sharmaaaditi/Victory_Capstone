window.onload = function () {
    alert("Welcome to Victory Vault!");
};

document.addEventListener("DOMContentLoaded", function() {

    const loginForm = document.querySelector(".login-form");

    if (loginForm) {
        
        loginForm.addEventListener("submit", function(event) {
            
            event.preventDefault();
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;

            if (username === "Chief" && password === "1234") {
                
                alert("Welcome back, Chief! Access Granted.");
                window.location.href = "coc.html"; 
                
            } else {
                
                alert("Wrong Username or Password! (Try: Chief / 1234)");
                
            }
        });
    }
});