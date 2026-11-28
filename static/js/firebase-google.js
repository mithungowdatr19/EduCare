import {
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import { auth } from "./firebase-config.js";

const provider = new GoogleAuthProvider();
provider.setCustomParameters({
    prompt: "select_account"
});

const googleButton = document.getElementById("google-auth-button");
const messageBox = document.getElementById("auth-message");

function showMessage(message, isError = true) {
    messageBox.textContent = message;
    messageBox.className = isError ? "message error" : "message success";
    messageBox.style.display = "block";
}

googleButton.addEventListener("click", async () => {
    const mode = googleButton.dataset.mode;
    const originalText = googleButton.textContent;

    let registrationAge = null;

    if (mode === "register") {
        const ageField = document.getElementById("age");
        registrationAge = Number(ageField.value);

        if (!ageField.value.trim() ||
            !Number.isInteger(registrationAge) ||
            registrationAge < 1 ||
            registrationAge > 120) {
            showMessage("Please enter a valid age between 1 and 120.");
            ageField.focus();
            return;
        }
    }

    googleButton.disabled = true;
    googleButton.textContent = "Connecting to Google...";

    try {
        const credential = await signInWithPopup(auth, provider);
        const user = credential.user;

        let profile = { mode };

        if (mode === "register") {
            if (!user.displayName) {
                await signOut(auth);
                throw new Error("Your Google account does not provide a display name.");
            }

            profile.name = user.displayName;
            profile.age = registrationAge;
        }

        const idToken = await user.getIdToken(true);

        const response = await fetch("/firebase-session", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${idToken}`
            },
            body: JSON.stringify(profile)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            await signOut(auth);
            throw new Error(result.message || "Unable to authenticate with EduCare.");
        }

        showMessage("Google authentication successful!", false);
        window.location.assign(result.redirect);

    } catch (error) {
        console.error("Google authentication error:", error);

        let message = error.message || "Google authentication failed.";

        if (error.code === "auth/popup-closed-by-user") {
            message = "Google sign-in was cancelled.";
        } else if (error.code === "auth/popup-blocked") {
            message = "Your browser blocked the Google sign-in popup. Please allow popups and try again.";
        } else if (error.code === "auth/account-exists-with-different-credential") {
            message = "An account already exists with this email using another sign-in method. Please use that method.";
        } else if (error.code === "auth/unauthorized-domain") {
            message = "This website domain is not authorized in Firebase Authentication.";
        }

        showMessage(message);
        googleButton.disabled = false;
        googleButton.textContent = originalText;
    }
});
