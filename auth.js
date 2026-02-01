import { auth, provider, signInWithPopup } from "./firebase.js";

window.login = async () => {
  await signInWithPopup(auth, provider);
  location.href = "index.html";
};
