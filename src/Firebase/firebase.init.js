// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAB4dZxTEsxRXuLZy9mgj_CNaAvOgUr0gI",
  authDomain: "alphacuevat.firebaseapp.com",
  projectId: "alphacuevat",
  storageBucket: "alphacuevat.firebasestorage.app",
  messagingSenderId: "778591221660",
  appId: "1:778591221660:web:2c2f09a16da92fd01cfa59"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;