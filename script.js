const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    clearErrors();

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Name Validation
    if (name === "") {
        showError("nameError", "Name is required");
        isValid = false;
    }

    // Email Validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

    if (email === "") {
        showError("emailError", "Email is required");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        showError("emailError", "Invalid email address");
        isValid = false;
    }

    // Phone Validation
    const phonePattern = /^[0-9]{10}$/;

    if (phone === "") {
        showError("phoneError", "Phone number is required");
        isValid = false;
    } else if (!phonePattern.test(phone)) {
        showError("phoneError", "Phone number must be 10 digits");
        isValid = false;
    }

    // Password Validation
    if (password.length < 8) {
        showError("passwordError", "Password must be at least 8 characters");
        isValid = false;
    }

    // Confirm Password
    if (confirmPassword !== password) {
        showError("confirmPasswordError", "Passwords do not match");
        isValid = false;
    }

    // Success
    if (isValid) {
        document.getElementById("successMessage").textContent =
            "Registration Successful!";
        form.reset();
    }
});

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll(".error");

    errors.forEach(error => {
        error.textContent = "";
    });

    document.getElementById("successMessage").textContent = "";
}