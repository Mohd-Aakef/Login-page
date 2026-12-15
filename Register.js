import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    sendEmailVerification,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDao-xP02gVpNLtD3u9T5eMhDQnJHHBjrk",
    authDomain: "login-pro7.firebaseapp.com",
    projectId: "login-pro7",
    storageBucket: "login-pro7.firebasestorage.app",
    messagingSenderId: "387129273010",
    appId: "1:387129273010:web:80324326ea0e13a62f37ab"
};

const auth = getAuth(initializeApp(firebaseConfig));
const googleProvider = new GoogleAuthProvider();

const form = document.querySelector("form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitButton = document.getElementById("sign");
const googleButton = document.querySelector(".google-btn");

// Message box (used instead of alert)
const messageBox = document.createElement("p");
messageBox.setAttribute("role", "status");
messageBox.style.cssText = "margin-bottom:16px;font-size:13px;text-align:center;";
form.prepend(messageBox);

if (passwordInput.hasAttribute("pattern")) {
    passwordInput.addEventListener("input", () => {
        passwordInput.setCustomValidity("");

        if (!passwordInput.checkValidity()) {
            passwordInput.setCustomValidity("Use only a-z, 0-9");
            showMessage(passwordInput.validationMessage);
        } else {
            showMessage("");
        }
    });
}   

function showMessage(text, type = "error") {
    messageBox.textContent = text;
    messageBox.style.color = type === "error" ? "#ff9c9c" : "#9ee6a8";
}

function setLoading(isLoading) {
    submitButton.disabled = isLoading;
    googleButton.disabled = isLoading;
    submitButton.style.opacity = isLoading ? "0.6" : "1";
}

function friendlyError(error) {
    const messages = {
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/wrong-password": "Incorrect email or password.",
        "auth/email-already-in-use": "An account with this email already exists. Please sign in.",
        "auth/weak-password": "Password must be at least 6 characters.",
        "auth/too-many-requests": "Too many attempts. Please try again later.",
        "auth/network-request-failed": "Please check your internet connection.",
        "auth/popup-closed-by-user": "The Google window was closed. Please try again.",
        "auth/popup-blocked": "Your browser blocked the popup. Please allow popups."
    };
    return messages[error.code] || "Something went wrong. Please try again.";
}

// Show the Sign Up message on the Sign In page
const savedMessage = sessionStorage.getItem("authMessage");
if (savedMessage) {
    showMessage(savedMessage, "success");
    sessionStorage.removeItem("authMessage");
}

async function signup(event) {
    event.preventDefault();
    setLoading(true);
    showMessage("");

    const email = emailInput.value.trim();

    try {
        const { user } = await createUserWithEmailAndPassword(auth, email, passwordInput.value);
        let note = "Account created. A verification link was sent to " + email + " (check spam too).";

        try {
            await sendEmailVerification(user);
        } catch (error) {
            console.error(error);
            note = "Account created, but the email was not sent. Sign in to get a new link.";
        }

        await signOut(auth);
        sessionStorage.setItem("authMessage", note);
        window.location.href = "SignIn.html";
    } catch (error) {
        console.error("Signup error:", error);
        showMessage(friendlyError(error));
        setLoading(false);
    }
}

async function signin(event) {
    event.preventDefault();
    setLoading(true);
    showMessage("");

    try {
        const { user } = await signInWithEmailAndPassword(
            auth, emailInput.value.trim(), passwordInput.value
        );

        if (!user.emailVerified) {
            let note = "Email not verified. We sent a new link, check your inbox and spam.";
            try {
                await sendEmailVerification(user);
            } catch (error) {
                console.error(error);
                note = "Email not verified. Please check the earlier link.";
            }
            await signOut(auth);
            showMessage(note);
            setLoading(false);
            return;
        }

        window.location.href = "Home.html";
    } catch (error) {
        console.error("Login error:", error);
        showMessage(friendlyError(error));
        setLoading(false);
    }
}

async function googleLogin() {
    setLoading(true);
    showMessage("");

    try {
        await signInWithPopup(auth, googleProvider);
        window.location.href = "Home.html";
    } catch (error) {
        console.error("Google login error:", error);
        showMessage(friendlyError(error));
        setLoading(false);
    }
}

// Used by onsubmit / onclick in the HTML
window.signup = signup;
window.signin = signin;
window.googleLogin = googleLogin;