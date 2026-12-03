import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAUOZfSmGbckKVQuQsiuWzpyNPh3pDY1S4",
    authDomain: "nexora-os-162cf.firebaseapp.com",
    projectId: "nexora-os-162cf",
    storageBucket: "nexora-os-162cf.firebasestorage.app",
    messagingSenderId: "134308142682",
    appId: "1:134308142682:web:08e03f9bd968dcc1c9c263",
    measurementId: "G-XL4LK7P0J3"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {
    auth,
    provider,
    signInWithPopup,
    onAuthStateChanged,
    signOut
};