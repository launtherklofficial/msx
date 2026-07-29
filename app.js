const store=document.getElementById("store");
const desktop=document.getElementById("desktop");

document.getElementById("storeButton").onclick=()=>{

store.style.display=
store.style.display=="block"
?"none":"block";

}

fetch("apps.json")

.then(r=>r.json())

.then(apps=>{

apps.forEach(app=>{

const div=document.createElement("div");

div.className="storeItem";

div.innerHTML=`

<span>${app.name}</span>

<button>Добавить</button>

`;

document.getElementById("apps")

.appendChild(div);

});

});
