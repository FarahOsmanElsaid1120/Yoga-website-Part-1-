import {
  getAuth,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  doc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { auth, db } from "./firebase_config.js";
const authform= document.getElementById("auth-form");
console.log(authform);
authform.addEventListener("submit", async (farah)=> {
  // console.log(farah)
  farah.preventDefault();
  const email = document.getElementById("user-email").value;
  const password = document.getElementById("user-password").value;
  console.log( email, password);


try {
  // true codes to strore data in firestore
  const userdetails = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );
  // console.log(userdetails)
  alert("Sign in successful");
  window.location.href="index.html"
  form.reset();
} catch (error) {
  console.log(error);
}
});