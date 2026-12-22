const validateForm = () => {
    let name = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;
    let terms = document.getElementById("terms").checked;

    if (name === "") {
        alert("Enter your name");
        return false;
    }

    if (email.includes("@") === false || email.includes(".") === false) {
        alert("Email must contain @ and a dot");
        return false;
    }

    // Exactly ten digits from 0 to 9.
    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Enter a 10 digit mobile number");
        return false;
    }

    if (password.length < 8) {
        alert("Password must have at least 8 characters");
        return false;
    }

    if (password !== confirm) {
        alert("Passwords do not match");
        return false;
    }

    if (terms === false) {
        alert("Please agree to the rules");
        return false;
    }

    alert("Validation successful! No account was created.");
    return false; // Classroom demo: do not submit.
};
