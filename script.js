console.log("JavaScript connected!");

// =======================
// FORM VALIDATION
// =======================

const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        // Reset message
        message.textContent = "";

        // Validation
        if (nameInput.value === "" || emailInput.value === "") {
            message.textContent = "Please fill in all fields.";
            message.style.color = "red";
            return;
        }

        if (!emailInput.value.includes("@")) {
            message.textContent = "Please enter a valid email.";
            message.style.color = "red";
            return;
        }

        // Success
        message.textContent = "Form submitted successfully!";
        message.style.color = "green";
    });
}

// =======================
// THEME TOGGLE
// =======================

const toggleButton = document.getElementById("themeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

if (toggleButton) {
    toggleButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });
}

// =======================
// ESCAPE KEY (ACCESSIBILITY)
// =======================

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});
