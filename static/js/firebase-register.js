import {
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import { auth } from "./firebase-config.js";

const form = document.getElementById("register-form");
const messageBox = document.getElementById("auth-message");
const submitButton = document.getElementById("register-button");

function showMessage(message, isError = true) {
    messageBox.textContent = message;
    messageBox.className = isError ? "message error" : "message success";
    messageBox.style.display = "block";
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = Number(document.getElementById("age").value);
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!name || !email || !password || !Number.isInteger(age) || age < 1 || age > 120) {
        showMessage("Please enter valid registration details.");
        return;
    }

    if (password.length < 8) {
        showMessage("Password must contain at least 8 characters.");
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Creating account...";

    let userCreated = false;

    try {
        const credential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        userCreated = true;

        await updateProfile(credential.user, {
            displayName: name
        });

        const idToken = await credential.user.getIdToken(true);

        const response = await fetch("/firebase-session", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${idToken}`
            },
            body: JSON.stringify({
                mode: "register",
                name,
                age
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to create your student profile.");
        }

        showMessage("Account created successfully. Opening your dashboard...", false);
        window.location.assign(result.redirect);

    } catch (error) {
        console.error("Firebase registration error:", error);

        let message = error.message || "Registration failed. Please try again.";

        if (error.code === "auth/email-already-in-use") {
            message = "This email is already registered. Please log in.";
        } else if (error.code === "auth/invalid-email") {
            message = "Please enter a valid email address.";
        } else if (error.code === "auth/weak-password") {
            message = "Please choose a stronger password.";
        } else if (userCreated) {
            message += " Your Firebase account may already exist. Try logging in or contact support if the problem continues.";
        }

        showMessage(message);
        submitButton.disabled = false;
        submitButton.textContent = "Create Account";
    }
});
