document.addEventListener("DOMContentLoaded", () => {
    
    function showNotification(message, isError = false) {
        const notification = document.getElementById('notification');
        if (!notification) return; 

        notification.textContent = message;
        notification.className = 'notification';
        if (isError) notification.classList.add('error');
        notification.classList.add('show');

        setTimeout(() => {``
            notification.classList.remove('show');
        }, 3500);
    }

    const container = document.getElementById('container');
    const signUpButton = document.getElementById('signUp');
    const signInButton = document.getElementById('signIn');
    const signUpButtonMobile = document.getElementById('signUpMobile');
    const signInButtonMobile = document.getElementById('signInMobile');

    if(signUpButton) signUpButton.addEventListener('click', () => container.classList.add("right-panel-active"));
    if(signInButton) signInButton.addEventListener('click', () => container.classList.remove("right-panel-active"));
    if(signUpButtonMobile) signUpButtonMobile.addEventListener('click', () => container.classList.add("right-panel-active"));
    if(signInButtonMobile) signInButtonMobile.addEventListener('click', () => container.classList.remove("right-panel-active"));

    const signUpForm = document.getElementById('signUpForm');
    const signInForm = document.getElementById('signInForm');

    // --- Sign Up Logic ---
    if(signUpForm) {
        signUpForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const Name = document.getElementById("inpt1");
            const email = document.getElementById("inpt2");
            const password = document.getElementById("inpt3");

            if (!Name.value || !email.value || !password.value) {
                showNotification("Please fill in all fields.", true);
                return;
            }
            if (password.value.length < 6) {
                showNotification("Password must be at least 6 characters.", true);
                return;
            }

            const data = {
                userName: Name.value,
                userEmail: email.value,
                userPassword: password.value
            };

            showNotification("Signing you up...");
            fetch("http://localhost:5000/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })
            .then(res => {
                if (!res.ok) return res.json().then(err => { throw new Error(err.message || "Sign up failed"); });
                return res.json();
            })
            .then(result => {
                showNotification("User Registered Successfully!");
                Name.value = email.value = password.value = "";
                container.classList.remove("right-panel-active");
            })
            .catch(err => showNotification(`Error: ${err.message}. (Is backend running?)`, true));
        });
    }

    // --- Sign In Logic ---
    if(signInForm) {
        signInForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById("inpt-email-login");
            const password = document.getElementById("inpt-pass-login");

            if (!email.value || !password.value) {
                showNotification("Please enter email and password.", true);
                return;
            }

            const data = {
                userEmail: email.value,
                userPassword: password.value
            };

            showNotification("Logging you in...");
            fetch("http://localhost:5000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })
            .then(res => {
                if (!res.ok) return res.json().then(err => { throw new Error(err.message || "Invalid credentials"); });
                return res.json();
            })
            .then(result => {
                if (result.token) {
                    showNotification("Login Successful! Redirecting...");
                    setTimeout(() => {
                        showNotification("Redirect to chat would happen here.");
                    }, 1500);
                } else {
                    showNotification("Login failed. Please check credentials.", true);
                }
            })
            .catch(err => showNotification(`Error: ${err.message}. (Is backend running?)`, true));
        });
    }
});
