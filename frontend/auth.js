const API = "http://localhost:5000/api/auth";

// Signup
async function signup() {
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    
    const errorDiv = document.getElementById("error");
    const successDiv = document.getElementById("success");
    
    errorDiv.textContent = "";
    successDiv.textContent = "";
    
    if (!username || !email || !password) {
        errorDiv.textContent = "All fields are required";
        return;
    }
    
    if (password.length < 6) {
        errorDiv.textContent = "Password must be at least 6 characters";
        return;
    }

    try {
        const res = await fetch(`${API}/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                password
            })
        });

        const data = await res.json();
        
        if (!res.ok) {
            errorDiv.textContent = data.message || "Signup failed";
            return;
        }

        successDiv.textContent = "Account created successfully! Redirecting to login...";
        setTimeout(() => {
            window.location.href = "login.html";
        }, 2000);
    } catch (error) {
        errorDiv.textContent = "Error connecting to server";
        console.error(error);
    }
}

// Login
async function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    
    const errorDiv = document.getElementById("error");
    errorDiv.textContent = "";
    
    if (!email || !password) {
        errorDiv.textContent = "All fields are required";
        return;
    }

    try {
        const res = await fetch(`${API}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await res.json();
        
        if (!res.ok) {
            errorDiv.textContent = data.message || "Login failed";
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("email", email);
        
        setTimeout(() => {
            window.location.href = "index.html";
        }, 500);
    } catch (error) {
        errorDiv.textContent = "Error connecting to server";
        console.error(error);
    }
}

// Logout
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    window.location.href = "login.html";
}

// Check if user is logged in
function checkAuth() {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "login.html";
    }
}