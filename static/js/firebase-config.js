import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCCnMrBkfoPUSS7oBfxE-nNA-JX0skGTk4",
    authDomain: "educare-d4f76.firebaseapp.com",
    projectId: "educare-d4f76",
    storageBucket: "educare-d4f76.firebasestorage.app",
    messagingSenderId: "676183370830",
    appId: "1:676183370830:web:5f2d07ce94e93f5de6a71f",
    measurementId: "G-166JYQN6S7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
