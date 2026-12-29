(()=> {
  const inventory=window.MagikaInventory;
  const modal=document.getElementById("modal");
  const modalTitle=document.getElementById("modal-title");
  const modalContent=document.getElementById("modal-content");
  const recipes=[
    {id:"papan_kayu",name:"Papan Kayu",icon:"🪚",rarity:"common",desc:"Potongan kayu yang diratakan untuk kegunaan pertukangan.",station:"Kedai Tukang",cost:[["kayu",3]],qty:1},
    {id:"tali_serat",name:"Tali Serat",icon:"🪢",rarity:"uncommon",desc:"Tali buatan tangan daripada serat tumbuhan.",station:"Kedai Tukang",cost:[["herba",2]],qty:1},
    {id:"ubat_herba",name:"Ubat Herba",icon:"🧪",rarity:"uncommon",desc:"Ramuan asas yang disediakan daripada herba dan bunga cempaka.",station:"Kedai Tukang",cost:[["herba",2],["cempaka",1]],qty:1},
    {id:"joran_asas",name:"Joran Asas",icon:"🎣",rarity:"common",desc:"Joran ringkas untuk aktiviti memancing.",station:"Kedai Tukang",cost:[["papan_kayu",2],["tali_serat",1]],qty:1},
    {id:"tukul_batu",name:"Tukul Batu",icon:"🔨",rarity:"common",desc:"Perkakas asas untuk kerja membentuk dan membaiki.",station:"Kedai Tukang",cost:[["batu",2],["papan_kayu",1]],qty:1}
  ];
  const itemMeta={
    papan_kayu:{category:"materials",description:"Kayu yang telah dipotong dan diratakan untuk kerja pertukangan."},
    tali_serat:{category:"materials",description:"Tali yang dianyam daripada serat tumbuhan."},
    ubat_herba:{category:"food",description:"Ramuan ringkas daripada herba dan bunga cempaka."},
    joran_asas:{category:"tools",description:"Joran ringkas untuk membantu aktiviti memancing."},
    tukul_batu:{category:"tools",description:"Perkakas asas untuk kerja membentuk dan membaiki."}
  };
  if(!inventory)return;
  recipes.forEach(r=>inventory.registerItem(r.id,{name:r.name,category:itemMeta[r.id].category,rarity:r.rarity,icon:r.icon,description:itemMeta[r.id].description}));
  let selected="papan_kayu";
  function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function qty(id){return inventory.getItems().filter(x=>x.id===id).reduce((n,x)=>n+x.qty,0);}
  function canCraft(r){return r.cost.every(([id,n])=>qty(id)>=n);}
  function render(){
    const r=recipes.find(x=>x.id===selected)||recipes[0];
    const list=recipes.map(x=>`<button type="button" class="craft-recipe ${x.id===selected?"selected":""}" data-recipe="${x.id}"><span class="craft-recipe-icon">${x.icon}</span><span class="craft-recipe-name">${esc(x.name)}</span><span class="craft-recipe-status">${canCraft(x)?"Boleh dibuat":"Bahan belum cukup"}</span></button>`).join("");
    const costs=r.cost.map(([id,n])=>{const item=inventory.getItems().find(x=>x.id===id);const known={kayu:["Kayu","🪵"],herba:["Herba Hutan","🌿"],cempaka:["Bunga Cempaka","🌼"],papan_kayu:["Papan Kayu","🪚"],tali_serat:["Tali Serat","🪢"],batu:["Batu Sungai","🪨"]}[id]||[id,"📦"];return `<div class="craft-cost"><span>${known[1]} ${known[0]}</span><b class="${qty(id)>=n?"enough":"short"}">${qty(id)} / ${n}</b></div>`;}).join("");
    modalContent.innerHTML=`
      <section class="craft-ui">
        <p class="craft-intro">Pilih resipi untuk melihat bahan yang diperlukan. Bahan hanya digunakan apabila hasil kraftangan berjaya dibuat.</p>
        <div class="craft-layout"><nav class="craft-list" aria-label="Senarai resipi">${list}</nav>
        <div class="craft-detail"><div class="craft-art">${r.icon}</div><h3>${esc(r.name)}</h3><span class="craft-rarity rarity-text-${r.rarity}">${r.rarity==="uncommon"?"Tidak Lazim":"Biasa"}</span><p>${esc(r.desc)}</p><h4>Bahan diperlukan</h4><div class="craft-costs">${costs}</div><button type="button" class="action craft-button" id="craft-make" ${canCraft(r)?"":"disabled"}>Hasilkan ×${r.qty}</button></div></div>
        <p class="craft-footnote">✦ Resipi asas · Bengkel Pak Pandai</p>
      </section>`;
    modalContent.querySelectorAll("[data-recipe]").forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.recipe;render()}));
    document.getElementById("craft-make").addEventListener("click",()=>make(r.id));
  }
  function make(id){
    const r=recipes.find(x=>x.id===id);
    if(!r||!canCraft(r))return;
    // Check every ingredient before consuming any, then deduct and award the crafted item.
    for(const [item,amount] of r.cost){if(!inventory.remove(item,amount))return;}
    if(!inventory.add(r.id,r.qty)){
      r.cost.forEach(([item,amount])=>inventory.add(item,amount));
      return;
    }
    modalContent.innerHTML=`<section class="craft-success"><div>${r.icon}</div><h3>Berjaya dihasilkan!</h3><p>${esc(r.name)} ×${r.qty}</p><small>Barangan telah dimasukkan ke dalam Beg Simpanan.</small><button type="button" class="action" id="craft-again">Kembali ke bengkel</button></section>`;
    document.getElementById("craft-again").addEventListener("click",()=>render());
  }
  function openWorkshop(){
    selected="papan_kayu";
    modalTitle.textContent="Bengkel Pak Pandai";
    render();
    modal.classList.remove("hidden");
  }
  const interactionAction=document.getElementById("interaction-action");
  interactionAction.addEventListener("click",e=>{
    const place=document.getElementById("interaction-title")?.textContent?.trim();
    if(!["Kedai Tukang","Kedai Pak Pandai"].includes(place))return;
    e.preventDefault();e.stopImmediatePropagation();openWorkshop();
  },true);
  window.MagikaCrafting={open:openWorkshop,getRecipes:()=>recipes.map(r=>({...r,cost:r.cost.map(x=>[...x])})),craft:make};
})();