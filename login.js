document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");

    if (!form) {
        console.error("Login form not found!");
        return;
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("message");

        try {
            message.textContent = "Checking login...";

            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                message.textContent = data.message || "Login failed!";
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("username", data.name);

            message.textContent = "Login successful!";

            window.location.href = "/index.html";

        } catch (error) {
            console.error("Login error:", error);
            message.textContent = "Server connection failed!";
        }
    });
});