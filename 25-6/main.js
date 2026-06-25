function updateTime() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("CurrentTime").innerHTML =
        `${hours}:${minutes}:${seconds}`;
}

updateTime(); 
setInterval(updateTime, 1000);

// form validation
document.getElementById("myForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Clear previous errors
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";

    let isValid = true;

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let phone = document.getElementById("phone").value.trim();

    // Name Validation
    if (name === "") {
        document.getElementById("nameError").innerHTML =
            "Name is required";
        isValid = false;
    }

    // Email Validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML =
            "Enter a valid email address";
        isValid = false;
    }

    // Password Validation
    if (password.length < 8) {
        document.getElementById("passwordError").innerHTML =
            "Password must be at least 8 characters";
        isValid = false;
    }

    // Phone Validation (10 digits)
    let phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
        document.getElementById("phoneError").innerHTML =
            "Enter a valid 10-digit phone number";
        isValid = false;
    }

    // Success
    if (isValid) {
        alert("Form submitted successfully!");
        document.getElementById("myForm").reset();
    }
});