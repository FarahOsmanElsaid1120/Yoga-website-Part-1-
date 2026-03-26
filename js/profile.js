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
  updateDoc,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
onAuthStateChanged(auth, async (user) => {
  if (user) {
    const userRef = doc(db, "users", user.uid);
    const usernsnap = await getDoc(userRef);
    console.log(usernsnap.data());
    if (usernsnap.exists()) {
      const data = usernsnap.data();
      console.log(data.fullname)
      document.getElementById("avatar").innerText=data.fullname[0].toUpperCase()
      document.getElementById("display-name").textContent=data.fullname
    }
}
});
let updateButton=document.getElementById("update-button");
updateButton.addEventListener("click", async() => {
    const user=auth.currentUser; 
    const docref= doc(db,"users",user.uid)
    await updateDoc(docref,{
        fullname:document.getElementById("name-input").value
    })
    alert("Profile is updated")
    location.reload();
})

