import {
  getAuth,
  createUserWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  doc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { auth, db } from "./firebase_config.js";
const signupform = document.getElementById("signup-form");
console.log(signupform);
signupform.addEventListener("submit", async (farah)=> {
  // console.log(farah)
  farah.preventDefault();
  const name = document.getElementById("user-name").value;
  const email = document.getElementById("user-email").value;
  const password = document.getElementById("user-password").value;
  console.log(name, email, password);


try {
  // true codes to strore data in firestore
  const userdetails = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );
  // console.log(userdetails)
  const user = userdetails.user;
  console.log(user)
  await setDoc(doc(db, "users", user.uid), {
    fullname: name,
    email: email,
    password: password,
    createdAt: new Date(),
  });

  alert("Account created succefully");
  form.reset();
} catch (error) {
  console.log(error);
}
});