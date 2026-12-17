// ==============================
// FIREBASE AUTHENTICATION
// ==============================

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";


// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyC1obLAcsozNUFlvkJKxkxPiJTvqC0OIMQ",
  authDomain: "edurise-2c1b7.firebaseapp.com",
  projectId: "edurise-2c1b7",
  storageBucket: "edurise-2c1b7.firebasestorage.app",
  messagingSenderId: "1051185736587",
  appId: "1:1051185736587:web:b7817f4b4963b8d5295d8e"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


// ==============================
// SIGNUP WITH EMAIL
// ==============================

const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const message = document.getElementById("signupMessage");

    message.innerText = "Creating your account...";

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth, email, password
      );

      await updateProfile(userCredential.user, {
        displayName: name
      });

      message.innerText = "Account created successfully!";
      signupForm.reset();

    } catch (error) {
      message.innerText = error.message;
    }
  });
}


// ==============================
// LOGIN WITH EMAIL
// ==============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    message.innerText = "Logging in...";

    try {
      await signInWithEmailAndPassword(auth, email, password);

      message.innerText = "Login successful! Welcome to EduRise.";
      loginForm.reset();

    } catch (error) {
      message.innerText = error.message;
    }
  });
}


// ==============================
// LOGIN WITH GOOGLE
// ==============================

const googleLoginBtn = document.getElementById("googleLoginBtn");

if (googleLoginBtn) {
  googleLoginBtn.addEventListener("click", async function() {
    const provider = new GoogleAuthProvider();

    try {
      await signInWithPopup(auth, provider);
      document.getElementById("loginMessage").innerText =
        "Google login successful! Welcome to EduRise.";

    } catch (error) {
      document.getElementById("loginMessage").innerText = error.message;
    }
  });
}