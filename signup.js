document.addEventListener("DOMContentLoaded",
() => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // stop page from reload

        // Get for Values
        const name =
    document.getElementById("name").value.trim();
        const email =
    document.getElementById("email").value.trim();
        const password =
    document.getElementById("password").value;
        const Confirmpassword =
    document.getElementById("Confirmpassword").value;

        // Validation
        if (!name || !email || !password || !Confirmpassword) {
            alert("All fields are required!");
            return;
        }

        if (password !== Confirmpassword) {
            alert("Passwords do not match!");
            return;
        }

        // save user details in localstorage (temporary database)
        const user = { name, email, password };
        localStorage.setItem("user", JSON.stringify(user));

        alert("signup successful! Redirecting to Login Page...");

        //Redirect to Login Page
        window.location.href = "Login.html";
    });
});