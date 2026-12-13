
import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    sendEmailVerification,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDao-xP02gVpNLtD3u9T5eMhDQnJHHBjrk",
    authDomain: "login-pro7.firebaseapp.com",
    projectId: "login-pro7",
    storageBucket: "login-pro7.firebasestorage.app",
    messagingSenderId: "387129273010",
    appId: "1:387129273010:web:80324326ea0e13a62f37ab"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Google Provider
const googleProvider = new GoogleAuthProvider();

// Email and Password Signup
async function signup(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        // Send verification email
        await sendEmailVerification(user);

        // Sign out until email is verified
        await signOut(auth);

        alert(
            "Account created successfully!\n\n" +
            "A verification link has been sent to " + email +
            "\n\nPlease check your inbox and spam folder."
        );

    } catch (error) {
        console.error("Signup Error:", error);
        alert(error.message);
    }
}

// Google Login
async function googleLogin() {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;

        alert("Google Login Successful! Welcome " + user.displayName);

        console.log("Name:", user.displayName);
        console.log("Email:", user.email);
        console.log("Verified:", user.emailVerified);
        console.log("UID:", user.uid);

    } catch (error) {
        console.error("Google Login Error:", error);
        alert(error.message);
    }
}

// Connect functions with HTML
window.signup = signup;
window.googleLogin = googleLogin;
