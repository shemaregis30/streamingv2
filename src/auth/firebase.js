// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth'
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBSann0OoHHoQGDcdkrzgovJQpzG2qtpUs",
  authDomain: "test-d53b5.firebaseapp.com",
  projectId: "test-d53b5",
  storageBucket: "test-d53b5.firebasestorage.app",
  messagingSenderId: "1052009401269",
  appId: "1:1052009401269:web:42c195196f944dd7c827fc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()
export const db = getFirestore(app)