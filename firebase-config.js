// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBBQ5kA17io1glSjVS8xI37tdBiZmIE5sM",
    authDomain: "student-management-syste-2a284.firebaseapp.com",
    projectId: "student-management-syste-2a284",
    storageBucket: "student-management-syste-2a284.firebasestorage.app",
    messagingSenderId: "43992911773",
    appId: "1:43992911773:web:de2a1ce74b87f348a7e974",
    measurementId: "G-D3MRYH0GNW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore (The Database) and Export it
export const db = getFirestore(app);