import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

/* ---------- LOGIN ---------- */
window.login = async function () {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {

    await signInWithEmailAndPassword(auth, email, password);

    window.location.href = "index.html";

  } catch (err) {

    const msg = document.getElementById("msg");
    if (msg) msg.innerText = err.message;
    else alert(err.message);

  }

};

/* ---------- REGISTER ---------- */
window.register = async function () {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {

    await createUserWithEmailAndPassword(auth, email, password);

    window.location.href = "index.html";

  } catch (err) {

    const msg = document.getElementById("msg");
    if (msg) msg.innerText = err.message;
    else alert(err.message);

  }

};