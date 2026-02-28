// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyCYsF7RTovLzJoQJZ648eyeA9ayHOdhQwQ",
  authDomain: "crud-app-ca1bf.firebaseapp.com",
  projectId: "crud-app-ca1bf",
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const colRef = collection(db, "notes");


















