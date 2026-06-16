import { db } from './firebase.js';
import { collection, addDoc, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

document.getElementById('mechanicForm').addEventListener('submit', async (e)=>{
e.preventDefault();
await addDoc(collection(db,'mechanics'),{
fullName:fullName.value,
shopName:shopName.value,
phone:phone.value,
area:area.value,
createdAt:new Date()
});
msg.innerText='Registered Successfully';
e.target.reset();
});

document.getElementById('findBtn').addEventListener('click', async ()=>{
results.innerHTML='Loading...';
const q=query(collection(db,'mechanics'),where('area','==',searchArea.value));
const snap=await getDocs(q);
results.innerHTML='';
snap.forEach(doc=>{
const m=doc.data();
results.innerHTML += `<div class="border p-3 rounded mt-2">
<h3 class="font-bold">${m.fullName}</h3>
<p>${m.shopName}</p>
<p>${m.phone}</p>
<a href="tel:${m.phone}" class="bg-green-600 text-white px-3 py-2 rounded inline-block mt-2">Call Now</a>
<a href="https://wa.me/${m.phone}" class="bg-emerald-500 text-white px-3 py-2 rounded inline-block mt-2">WhatsApp</a>
</div>`;
});
});
