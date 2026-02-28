// ===== Firebase =====
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 🔥 USE YOUR OWN FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyCYsF7RTovLzJoQJZ648eyeA9ayHOdhQwQ",
  authDomain: "crud-app-ca1bf.firebaseapp.com",
  projectId: "crud-app-ca1bf",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

signupBtn.onclick = async () => {
  try {
    await createUserWithEmailAndPassword(auth, signupEmail.value, signupPassword.value);
    alert("Signup successful! Please login.");
    window.location.href = "login.html";
  } catch (error) {
    if (error.code === "auth/email-already-in-use") {
      window.location.href = "login.html";
    } else {
      alert(error.message);
    }
  }
};