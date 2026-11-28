import {
    GoogleAuthProvider,
    signInWithPopup,
    EmailAuthProvider,
    linkWithCredential,
    signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import { auth } from "./firebase-config.js";

const emailField = document.getElementById("email");
const passwordField = document.getElementById("link-password");
const confirmField = document.getElementById("confirm-link-password");
const linkButton = document.getElementById("link-password-button");
const messageBox = document.getElementById("auth-message");

function showMessage(message, isError = true) {
    messageBox.textContent = message;
    messageBox.className = isError ? "message error" : "message success";
    messageBox.style.display = "block";
}

linkButton.addEventListener("click", async () => {
    const email = emailField.value.trim().toLowerCase();
    const password = passwordField.value;
    const confirmation = confirmField.value;

    if (!email) {
        showMessage("Enter your existing Google account email address.");
        emailField.focus();
        return;
    }

    if (password.length < 8) {
        showMessage("Your new password must contain at least 8 characters.");
        passwordField.focus();
        return;
    }

    if (password !== confirmation) {
        showMessage("The passwords do not match.");
        confirmField.focus();
        return;
    }

    linkButton.disabled = true;
    linkButton.textContent = "Verifying Google account...";

    try {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });

        const googleResult = await signInWithPopup(auth, provider);
        const user = googleResult.user;

        if (!user.email || user.email.toLowerCase() !== email) {
            await signOut(auth);
            throw new Error(
                "The selected Google account does not match the email address entered."
            );
        }

        if (!user.emailVerified) {
            await signOut(auth);
            throw new Error(
                "Please verify your Google account email before linking a password."
            );
        }

        const emailCredential = EmailAuthProvider.credential(
            email,
            password
        );

        linkButton.textContent = "Linking password...";

        await linkWithCredential(user, emailCredential);

        const idToken = await user.getIdToken(true);

        const response = await fetch("/firebase-session", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${idToken}`
            },
            body: JSON.stringify({ mode: "login" })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                "Your password was linked successfully, but EduCare could not open your session. Please use Google Login again."
            );
        }

        showMessage("Email and password linked successfully!", false);
        window.location.assign(result.redirect);

    } catch (error) {
        console.error("Firebase password linking error:", error);

        const messages = {
            "auth/credential-already-in-use":
                "This email/password credential is already linked to another Firebase account.",
            "auth/provider-already-linked":
                "Email and password login is already enabled for this account.",
            "auth/email-already-in-use":
                "This email is already used by another Firebase account.",
            "auth/weak-password":
                "Please choose a stronger password.",
            "auth/popup-closed-by-user":
                "Google verification was cancelled.",
            "auth/popup-blocked":
                "Your browser blocked the Google verification popup.",
            "auth/unauthorized-domain":
                "This website domain is not authorized in Firebase."
        };

        showMessage(messages[error.code] || error.message || "Unable to link the password.");

        linkButton.disabled = false;
        linkButton.textContent = "Enable Email & Password Login";
    }
});
