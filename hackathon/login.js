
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




loginBtn.onclick = async () => {
  try {
    await signInWithEmailAndPassword(auth, loginEmail.value, loginPassword.value);
    window.location.href = "home.html";
  } catch {
    alert("Invalid email or password");
  }
};
