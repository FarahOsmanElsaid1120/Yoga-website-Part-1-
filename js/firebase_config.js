import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyCfqzBIpxiaQt2OdP2-_avsPLBFqPDcNPE",
  authDomain: "yoga-website-d48d0.firebaseapp.com",
  projectId: "yoga-website-d48d0",
  storageBucket: "yoga-website-d48d0.firebasestorage.app",
  messagingSenderId: "965702584143",
  appId: "1:965702584143:web:011ed0c6f7cdcadc80a73a",
  measurementId: "G-Q6VXRWX9R5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app)
 export const db= getFirestore(app)