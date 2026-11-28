import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import { auth } from "./firebase-config.js";

const form = document.getElementById("login-form");
const messageBox = document.getElementById("auth-message");
const submitButton = document.getElementById("login-button");

function showMessage(message, isError = true) {
    messageBox.textContent = message;
    messageBox.className = isError ? "message error" : "message success";
    messageBox.style.display = "block";
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        showMessage("Please enter your email and password.");
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Signing in...";

    try {
        const credential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const idToken = await credential.user.getIdToken(true);

        const response = await fetch("/firebase-session", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${idToken}`
            },
            body: JSON.stringify({
                mode: "login"
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            await signOut(auth);
            throw new Error(result.message || "Unable to load your student profile.");
        }

        showMessage("Login successful. Welcome back!", false);
        window.location.assign(result.redirect);

    } catch (error) {
        console.error("Firebase login error:", error);

        let message = error.message || "Login failed. Please try again.";

        if (error.code === "auth/invalid-credential" ||
            error.code === "auth/wrong-password" ||
            error.code === "auth/user-not-found") {
            message = "Incorrect email or password.";
        } else if (error.code === "auth/invalid-email") {
            message = "Please enter a valid email address.";
        } else if (error.code === "auth/too-many-requests") {
            message = "Too many attempts. Please try again later.";
        }

        showMessage(message);
        submitButton.disabled = false;
        submitButton.textContent = "Log In";
    }
});
