// Calculateur prototype WoW Forever Toolkit — arbre Givre à valider avec les données du serveur.
const talents = [
 {id:"frostbolt",name:"Éclair de givre amélioré",max:5,tier:1},
 {id:"precision",name:"Précision élémentaire",max:3,tier:1},
 {id:"shards",name:"Éclats de glace",max:5,tier:1},
 {id:"frostbite",name:"Morsure du givre",max:3,tier:2},
 {id:"nova",name:"Nova de givre améliorée",max:2,tier:2},
 {id:"permafrost",name:"Permafrost",max:3,tier:2},
 {id:"piercing",name:"Glace pénétrante",max:3,tier:3},
 {id:"coldsnap",name:"Cône de froid amélioré",max:3,tier:3},
 {id:"reach",name:"Allonge arctique",max:2,tier:3},
 {id:"channeling",name:"Canalisation du givre",max:3,tier:4},
 {id:"shatter",name:"Fracasser",max:5,tier:4},
 {id:"iceblock",name:"Bloc de glace",max:1,tier:5},
 {id:"cold_snap",name:"Transfert de froid",max:1,tier:5},
 {id:"winter",name:"Froid hivernal",max:5,tier:6},
 {id:"barrier",name:"Barrière de glace",max:1,tier:7}
];
const ranks=Object.fromEntries(talents.map(t=>[t.id,0]));
const grid=document.getElementById("talentGrid");
const levelSlider=document.getElementById("levelSlider");
const pointsAvailable=()=>Math.max(0,Number(levelSlider.value)-9);
const spent=()=>Object.values(ranks).reduce((a,b)=>a+b,0);
function render(){
 grid.innerHTML="";
 for(let tier=1;tier<=7;tier++){
  const box=document.createElement("div");box.className="tier";
  const heading=document.createElement("h3");heading.textContent=`Palier ${tier} · ${Math.max(0,(tier-1)*5)} points requis`;box.append(heading);
  talents.filter(t=>t.tier===tier).forEach(t=>{
   const row=document.createElement("div");row.className="talent";
   const info=document.createElement("div");info.innerHTML=`<span class="talent-name">${t.name}</span><small>${ranks[t.id]}/${t.max} rangs</small>`;
   const controls=document.createElement("div");controls.className="rank-controls";
   const minus=document.createElement("button");minus.textContent="−";minus.disabled=ranks[t.id]===0;minus.setAttribute("aria-label",`Retirer un rang : ${t.name}`);
   minus.onclick=()=>{ranks[t.id]--;render()};
   const count=document.createElement("span");count.className="rank";count.textContent=ranks[t.id];
   const plus=document.createElement("button");plus.textContent="+";plus.disabled=ranks[t.id]>=t.max||spent()>=pointsAvailable()||spent()<((t.tier-1)*5);plus.setAttribute("aria-label",`Ajouter un rang : ${t.name}`);
   plus.onclick=()=>{ranks[t.id]++;render()};
   controls.append(minus,count,plus);row.append(info,controls);box.append(row);
  });grid.append(box);
 }
 document.getElementById("spent").textContent=spent();
 document.getElementById("remaining").textContent=pointsAvailable()-spent();
 document.getElementById("level").textContent=levelSlider.value;
 document.getElementById("levelLabel").textContent=levelSlider.value;
}
levelSlider.addEventListener("input",()=>{
 while(spent()>pointsAvailable()){
  const last=[...talents].reverse().find(t=>ranks[t.id]>0);if(!last)break;ranks[last.id]--;
 }
 render();
});
document.getElementById("reset").onclick=()=>{talents.forEach(t=>ranks[t.id]=0);document.getElementById("shareArea").hidden=true;render()};
document.getElementById("share").onclick=()=>{
 const payload={n:document.getElementById("buildName").value,l:Number(levelSlider.value),r:ranks};
 const url=new URL(location.href);url.searchParams.set("build",btoa(unescape(encodeURIComponent(JSON.stringify(payload)))));
 document.getElementById("shareOutput").value=url.href;document.getElementById("shareArea").hidden=false;
};
document.getElementById("copy").onclick=async()=>{const el=document.getElementById("shareOutput");el.select();try{await navigator.clipboard.writeText(el.value);document.getElementById("copy").textContent="Lien copié !"}catch(e){document.getElementById("copy").textContent="Sélectionnez puis copiez le lien"}};
try{const encoded=new URLSearchParams(location.search).get("build");if(encoded){const data=JSON.parse(decodeURIComponent(escape(atob(encoded))));if(data.r){talents.forEach(t=>ranks[t.id]=Math.max(0,Math.min(t.max,Number(data.r[t.id])||0)))}if(data.l>=10&&data.l<=60)levelSlider.value=data.l;if(data.n)document.getElementById("buildName").value=data.n}}catch(e){}
render();