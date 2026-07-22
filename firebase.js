// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBpHL3QTzPn27gWYFZWS_KzQUa4g4f_3z4",
  authDomain: "kuldeep-kick-style.firebaseapp.com",
  projectId: "kuldeep-kick-style",
  storageBucket: "kuldeep-kick-style.firebasestorage.app",
  messagingSenderId: "367860712040",
  appId: "1:367860712040:web:3da792adb44fabb12c71dd",
  measurementId: "G-GNQYBN30DW"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
Ye code hai