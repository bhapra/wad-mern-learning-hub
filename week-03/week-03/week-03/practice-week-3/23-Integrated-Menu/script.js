const form = document.getElementById("regForm");

// copy the typed details to the pass
const updatePass = () => {
    document.getElementById("passName").textContent = form.fullname.value || "Your Name";
    document.getElementById("passRoll").textContent = form.roll.value || "Roll Number";
    document.getElementById("passDept").textContent = form.department.value || "Department";
    document.getElementById("passFood").textContent = form.food.value || "Favourite Food";

    const mark = document.getElementById("passType");
    mark.textContent = form.foodType.value;

    if (form.foodType.value === "Veg") {
        mark.style.color = "green";
    } else {
        mark.style.color = "red";
    }
};

form.addEventListener("input", updatePass);

form.addEventListener("reset", () => {
    clearErrors();
    const result = document.getElementById("result");
    if (result) result.textContent = "";
    setTimeout(updatePass, 0);
});

// open and close the rules
const toggleRules = () => {
    document.getElementById("rules").classList.toggle("show");
};

document.getElementById("rulesBtn").addEventListener("click", toggleRules);

// small functions, each one checks one rule
const isRollOk = (roll) => roll.length === 10;
const isEmailOk = (email) => email.includes("@") && email.includes(".");
const isMobileOk = (mobile) => /^[0-9]{10}$/.test(mobile);
const isPasswordOk = (password) => password.length >= 8;

// write a message below the field
const showError = (id, message) => {
    document.getElementById(id + "Error").textContent = message;
};

const clearErrors = () => {
    const errors = document.querySelectorAll(".error");

    errors.forEach((error) => {
        error.textContent = "";
    });
};

const validateForm = () => {
    let ok = true;
    clearErrors();

    if (form.fullname.value.trim() === "") {
        showError("fullname", "Enter your name");
        ok = false;
    }

    if (!isRollOk(form.roll.value)) {
        showError("roll", "Roll number must have 10 characters");
        ok = false;
    }

    if (!isEmailOk(form.email.value)) {
        showError("email", "Enter a correct email");
        ok = false;
    }

    if (!isMobileOk(form.mobile.value)) {
        showError("mobile", "Enter a 10 digit mobile number");
        ok = false;
    }

    if (form.department.value === "") {
        showError("department", "Select your department");
        ok = false;
    }

    if (form.food.value === "") {
        showError("food", "Select your favourite food");
        ok = false;
    }

    if (!isPasswordOk(form.password.value)) {
        showError("password", "Use at least 8 characters");
        ok = false;
    }

    if (form.confirm.value !== form.password.value) {
        showError("confirm", "Passwords do not match");
        ok = false;
    }

    if (!form.terms.checked) {
        showError("terms", "Please agree to the rules");
        ok = false;
    }

    return ok;
};

const popup = document.getElementById("popup");

form.addEventListener("submit", (event) => {
    event.preventDefault();   // do not reload the page

    if (validateForm()) {
        popup.showModal();
        localStorage.setItem("campusbite-practice-name", form.fullname.value.trim());
        document.getElementById("welcome").textContent =
            "Welcome, " + form.fullname.value.trim() + "!";
    }
});

document.getElementById("closeBtn").addEventListener("click", () => {
    popup.close();
});

// when the page opens, look for a saved name
const savedName = localStorage.getItem("campusbite-practice-name");

if (savedName) {
    document.getElementById("welcome").textContent = "Welcome back, " + savedName + "!";
}


document.getElementById("forgetName").addEventListener("click", () => {
    localStorage.removeItem("campusbite-practice-name");
    document.getElementById("welcome").textContent = "";
});
