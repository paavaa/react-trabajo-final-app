// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB0qkm1RqAC3Q_WFu5qVMwtKKUUdY8EXsg",
    authDomain: "react-app-97556.firebaseapp.com",
    projectId: "react-app-97556",
    storageBucket: "react-app-97556.firebasestorage.app",
    messagingSenderId: "338883383840",
    appId: "1:338883383840:web:69c4d4de5c27231d9a2245"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);