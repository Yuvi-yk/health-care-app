 document.getElementById('signupForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const signupBtn = document.getElementById('signupBtn');
            const btnText = document.getElementById('btnText');
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // Update UI to show loading
            btnText.innerText = "Creating Account...";
            signupBtn.style.opacity = "0.7";
            signupBtn.disabled = true;

            // Save user data to LocalStorage for use in login.html
            const userData = {
                name: name,
                email: email,
                password: password
            };
            localStorage.setItem("userData", JSON.stringify(userData));

            // Simulate a delay for effect
            setTimeout(() => {
                alert("Welcome " + name + "! Account created successfully.");
                window.location.href = "login.html"; // Redirect to your login page
            }, 1500);
        });