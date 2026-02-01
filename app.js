import { db, collection, getDocs, updateDoc, doc } from "./firebase.js";

const box = document.getElementById("news");
const snap = await getDocs(collection(db, "news"));

snap.forEach(d => {
  const n = d.data();
  const div = document.createElement("div");

  div.innerHTML = `
    <h2>${n.title}</h2>
    <img src="${n.image}" width="300">
    <p>${n.content}</p>
    <button onclick="like('${d.id}', ${n.likes})">👍 ${n.likes}</button>
  `;

  box.appendChild(div);
});

window.like = async (id, likes) => {
  await updateDoc(doc(db, "news", id), { likes: likes + 1 });
  location.reload();
};
