// Import required Firebase functions
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

// --- Replace with your Firebase config from Firebase Console ---
const firebaseConfig = {
  apiKey: "AIzaSyDOL0mGWNAx3DIQAOu56ONX17Ev0ThogIQ",
  authDomain: "bluestock-internship-5a9e5.firebaseapp.com",
  projectId: "bluestock-internship-5a9e5",
  storageBucket: "bluestock-internship-5a9e5.firebasestorage.app",
  messagingSenderId: "122442744408",
  appId: "1:122442744408:web:6d24872dafcefe3203002d",
  measurementId: "G-1B1DZ3RCDB"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Login and get token
const email = "mytest@example.com";   // <-- Replace with your Firebase user email
const password = "123456";        // <-- Replace with your Firebase user password

signInWithEmailAndPassword(auth, email, password)
  .then(async (userCredential) => {
    const token = await userCredential.user.getIdToken();
    console.log("Firebase ID Token:", token);
  })
  .catch((error) => {
    console.error("Login failed:", error.message);
  });
