import { auth, db } from "./firebase_config.js";
import {
  onAuthStateChanged,
  getAuth,
  signOut
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  doc,
  setDoc,
  getDoc,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
const usersection = document.getElementById("user-section");
const username = document.getElementById("username");
const logout_button = document.getElementById("logoutbutton");
const loginsection = document.getElementById("login-section");
onAuthStateChanged(auth, async (user) => {
  if (user) {
    const userRef = doc(db, "users", user.uid);
    const usernsnap = await getDoc(userRef);
    console.log(usernsnap.data());
    if (usernsnap.exists()) {
      const data = usernsnap.data();
      console.log(data.fullname);
      username.innerText = data.fullname;
      loginsection.style.display = "none";
      usersection.style.display = "block";
    }
  } else {
    console.log("hello");
    loginsection.style.display = "block";
    usersection.style.display = "none";
  }
});
logout_button.addEventListener("click",async()=>{
  await signOut(auth);
  window.location.href="index.html"
})
