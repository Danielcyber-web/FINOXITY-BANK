document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Get Login Values
        const email =
    document.getElementById("email").value.trim();
        const password =
    document.getElementById("password").value;

        // Get saved user data from localstorage
        const savedUser = 
    JSON.parse(localStorage.getItem("user"));

        if(!savedUser) {
            alert("No acount found! please signup first.");
            window.location.href = "Signup.html";
            return;
        }

        // check credentials
        if (email === savedUser.email && password === savedUser.password) {
            alert("Login successful! Redirecting to dashboard.html");
            window.location.href = "Dasboard.html"; // Redirect to user dashboard
        } else {
            alert("Invalid email or password. Please try again.");
        }
    });
});