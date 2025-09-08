// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyALFXw7l8SAB4cEBIWY_3zgonAR6Q_g-0Y",
  authDomain: "job-tracker-bdb9e.firebaseapp.com",
  projectId: "job-tracker-bdb9e",
  storageBucket: "job-tracker-bdb9e.firebasestorage.app",
  messagingSenderId: "90890520410",
  appId: "1:90890520410:web:26b3ccd278025740f39563"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export const db = getFirestore(app)