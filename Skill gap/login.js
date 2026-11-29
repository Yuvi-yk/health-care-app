document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const errorDiv = document.getElementById('errorMessage');
            const loginBtn = document.getElementById('loginBtn');

            // 1. Get the user from LocalStorage (Saved during Signup)
            const storedUser = JSON.parse(localStorage.getItem("userData"));

            // 2. Simple Validation Logic
            if (storedUser && storedUser.email === email && storedUser.password === password) {
                // Success
                errorDiv.style.display = 'none';
                loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authorizing...';
                
                // Save "session" so main page knows we are logged in
                localStorage.setItem("user", storedUser.name);

                setTimeout(() => {
                    window.location.href = "index.html"; // Redirect to Main App
                }, 1000);
            } else {
                // Failure
                errorDiv.style.display = 'block';
                // Trigger shake animation again
                errorDiv.style.animation = 'none';
                errorDiv.offsetHeight; /* trigger reflow */
                errorDiv.style.animation = null;
            }
        });