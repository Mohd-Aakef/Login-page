import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDao-xP02gVpNLtD3u9T5eMhDQnJHHBjrk",
  authDomain: "login-pro7.firebaseapp.com",
  projectId: "login-pro7",
  storageBucket: "login-pro7.firebasestorage.app",
  messagingSenderId: "387129273010",
  appId: "1:387129273010:web:80324326ea0e13a62f37ab"
};

const auth = getAuth(initializeApp(firebaseConfig));

const getValue = (id) => document.getElementById(id).value;
const goHome = () => window.location.href = "Home.html";
const showError = (err) => alert("Error: " + err.message);

window.signup = function (e) {
  e.preventDefault();
  createUserWithEmailAndPassword(auth, getValue("email"), getValue("password"))
    .then(goHome)
    .catch(showError);
};

window.login = function (e) {
  e.preventDefault();
  signInWithEmailAndPassword(auth, getValue("email"), getValue("password"))
    .then(goHome)
    .catch(showError);
};

