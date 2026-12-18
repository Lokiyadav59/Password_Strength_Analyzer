
// ===================================
// PASSGUARD DASHBOARD
// ===================================

// Get logged-in user
const userData = sessionStorage.getItem("loggedInUser");

if (!userData) {
    window.location.replace("login.html");
}

const loggedInUser = JSON.parse(userData || "null");

// Display welcome message
const welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser && loggedInUser) {
    welcomeUser.textContent = "Welcome, " + loggedInUser.name + "!";
}


// ===================================
// LOGOUT FUNCTION
// ===================================

function logout() {
    sessionStorage.removeItem("loggedInUser");
    window.location.replace("login.html");
}


// ===================================
// PASSWORD STRENGTH ANALYZER
// ===================================

const passwordInput = document.getElementById("password");

const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");
const scoreText = document.getElementById("score");

const lengthCheck = document.getElementById("length");
const uppercaseCheck = document.getElementById("uppercase");
const numberCheck = document.getElementById("number");
const symbolCheck = document.getElementById("symbol");
const patternCheck = document.getElementById("pattern");

const suggestions = document.getElementById("suggestions");


// Update requirement status
function updateRequirement(element, condition, text) {

    if (!element) return;

    element.textContent =
        (condition ? "✓ " : "✗ ") + text;

    element.style.color =
        condition ? "green" : "red";
}


// Analyze password
function analyzePassword() {

    const password = passwordInput.value;

    if (password.length === 0) {

        strengthFill.style.width = "0%";

        strengthText.textContent =
            "Password Strength: Not Checked";

        scoreText.textContent = "Score: 0/100";

        suggestions.innerHTML =
            "<li>Enter a password to get suggestions.</li>";

        updateRequirement(lengthCheck, false, "At least 12 characters");
        updateRequirement(uppercaseCheck, false, "Uppercase and lowercase letters");
        updateRequirement(numberCheck, false, "Contains a number");
        updateRequirement(symbolCheck, false, "Contains a special character");
        updateRequirement(patternCheck, false, "Avoids common patterns");

        return;
    }

    // Password conditions
    const hasLength = password.length >= 12;

    const hasUpperLower =
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password);

    const hasNumber = /[0-9]/.test(password);

    const hasSymbol =
        /[^A-Za-z0-9]/.test(password);

    const commonPatterns = [
        "password",
        "123456",
        "qwerty",
        "admin",
        "letmein",
        "welcome"
    ];

    const lowerPassword = password.toLowerCase();

    const hasCommonPattern = commonPatterns.some(
        pattern => lowerPassword.includes(pattern)
    );

    const avoidsPattern = !hasCommonPattern;

    // Update requirements
    updateRequirement(lengthCheck, hasLength, "At least 12 characters");

    updateRequirement(
        uppercaseCheck,
        hasUpperLower,
        "Uppercase and lowercase letters"
    );

    updateRequirement(numberCheck, hasNumber, "Contains a number");

    updateRequirement(
        symbolCheck,
        hasSymbol,
        "Contains a special character"
    );

    updateRequirement(
        patternCheck,
        avoidsPattern,
        "Avoids common patterns"
    );

    // Calculate score
    let score = 0;

    if (hasLength) score += 20;
    if (hasUpperLower) score += 20;
    if (hasNumber) score += 20;
    if (hasSymbol) score += 20;
    if (avoidsPattern) score += 20;

    // Extra length bonus is not needed;
    // the five criteria make the maximum 100.
    scoreText.textContent = "Score: " + score + "/100";

    // Display strength
    strengthFill.style.width = score + "%";

    if (score <= 20) {

        strengthText.textContent = "Password Strength: Very Weak";

    } else if (score <= 40) {

        strengthText.textContent = "Password Strength: Weak";

    } else if (score <= 60) {

        strengthText.textContent = "Password Strength: Medium";

    } else if (score <= 80) {

        strengthText.textContent = "Password Strength: Strong";

    } else {

        strengthText.textContent = "Password Strength: Very Strong";

    }

    // Suggestions
    let tips = [];

    if (!hasLength) {
        tips.push("Use at least 12 characters.");
    }

    if (!hasUpperLower) {
        tips.push("Include uppercase and lowercase letters.");
    }

    if (!hasNumber) {
        tips.push("Add at least one number.");
    }

    if (!hasSymbol) {
        tips.push("Add a special character like @, # or $.");
    }

    if (!avoidsPattern) {
        tips.push("Avoid common words and number patterns.");
    }

    if (tips.length === 0) {
        tips.push("Excellent! All five checks passed.");
    }

    suggestions.innerHTML = "";

    tips.forEach(function(tip) {

        const li = document.createElement("li");

        li.textContent = tip;

        suggestions.appendChild(li);

    });

}


// Listen for password input
if (passwordInput) {
    passwordInput.addEventListener("input", analyzePassword);
}


// ===================================
// SHOW / HIDE PASSWORD
// ===================================

const toggleBtn = document.getElementById("toggleBtn");

if (toggleBtn) {

    toggleBtn.addEventListener("click", function() {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            toggleBtn.textContent = "Hide";

        } else {

            passwordInput.type = "password";
            toggleBtn.textContent = "Show";

        }

    });

}


// ===================================
// GENERATE STRONG PASSWORD
// ===================================

const generateBtn = document.getElementById("generateBtn");

if (generateBtn) {

    generateBtn.addEventListener("click", function() {

        const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lower = "abcdefghijklmnopqrstuvwxyz";
        const numbers = "0123456789";
        const symbols = "!@#$%^&*";

        const allCharacters =
            upper + lower + numbers + symbols;

        let password = "";

        password += upper[Math.floor(Math.random() * upper.length)];
        password += lower[Math.floor(Math.random() * lower.length)];
        password += numbers[Math.floor(Math.random() * numbers.length)];
        password += symbols[Math.floor(Math.random() * symbols.length)];

        for (let i = 4; i < 16; i++) {

            password += allCharacters[
                Math.floor(Math.random() * allCharacters.length)
            ];

        }

        // Shuffle password
        password = password.split("").sort(
            () => Math.random() - 0.5
        ).join("");

        passwordInput.value = password;

        analyzePassword();

    });

}
