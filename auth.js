// Mock Authentication Logic
// In a real app, this would use Firebase Auth

let currentUser = JSON.parse(localStorage.getItem('user')) || null;

const loginBtn = document.getElementById('login-btn');
// We will create the modal dynamically or checking if it exists
// For this MVP, we will use a simple prompt or simulated modal toggle if we had one.
// Let's create a login function that toggles a class on the body or shows an alert for now
// until we build the full Modal UI.

function initAuth() {
    updateAuthUI();

    loginBtn.addEventListener('click', () => {
        if (currentUser) {
            // Logout
            if (confirm("Are you sure you want to log out?")) {
                currentUser = null;
                localStorage.removeItem('user');
                updateAuthUI();
            }
        } else {
            // Simulate Login
            const email = prompt("Enter email (demo@slice.com):", "demo@slice.com");
            if (email) {
                currentUser = {
                    name: "Demo User",
                    email: email,
                    role: "user"
                };
                localStorage.setItem('user', JSON.stringify(currentUser));
                updateAuthUI();
                alert("Logged in successfully!");
            }
        }
    });
}

function updateAuthUI() {
    if (currentUser) {
        loginBtn.innerHTML = '<i class="fa-solid fa-user-check"></i> Profile';
        loginBtn.classList.replace('btn-primary', 'btn-glass');
    } else {
        loginBtn.innerHTML = '<i class="fa-regular fa-user"></i> Login';
        loginBtn.classList.replace('btn-glass', 'btn-primary');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', initAuth);
