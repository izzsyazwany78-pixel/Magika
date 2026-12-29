(()=> {
  const inventory=window.MagikaInventory,energy=window.MagikaEnergy;
  const modal=document.getElementById("modal"),title=document.getElementById("modal-title"),content=document.getElementById("modal-content");
  if(!inventory||!energy)return;
  const COST=12;
  const fish=[
    {id:"keli",name:"Ikan Keli",icon:"🐟",rarity:"Biasa",weight:48},
    {id:"haruan",name:"Ikan Haruan",icon:"🐠",rarity:"Biasa",weight:27},
    {id:"sepat",name:"Ikan Sepat",icon:"🐡",rarity:"Tidak Lazim",weight:17},
    {id:"tengas",name:"Ikan Tengas",icon:"🐟",rarity:"Langka",weight:7},
    {id:"kelah",name:"Ikan Kelah",icon:"🐟",rarity:"Epik",weight:1}
  ];
  function hasRod(){return inventory.getItems().some(x=>x.id==="joran_asas"&&x.qty>0);}
  function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
  function openJeti(){
    title.textContent="Jeti Seri Purnama";
    if(!hasRod()){
      content.innerHTML=`<section class="fish-panel fish-locked"><div class="fish-hero">🎣</div><h3>Belum memiliki joran</h3><p>Untuk memancing di jeti, hasilkan <b>Joran Asas</b> terlebih dahulu di Bengkel Pak Pandai.</p><div class="fish-requirement">Resipi: 2 Papan Kayu + 1 Tali Serat</div><button type="button" class="action" id="fish-workshop">Lihat bengkel</button></section>`;
      document.getElementById("fish-workshop").addEventListener("click",()=>window.MagikaCrafting?.open());
    }else{
      content.innerHTML=`<section class="fish-panel"><div class="fish-hero">🌊</div><h3>Air sungai mengalir tenang</h3><p>Lontarkan mata kail dan tunggu saat ikan menyambar umpan.</p><div class="fish-cost"><span>✧ Tenaga bagi setiap lontaran</span><b>${COST}</b></div><div class="fish-cost"><span>✧ Tenaga semasa</span><b>${energy.get()}/100</b></div><button type="button" class="action fish-cast" id="fish-cast" ${energy.get()<COST?"disabled":""}>Lontar mata kail</button><small class="fish-hint">Tekan “Sambar!” apabila penanda bergerak memasuki kawasan keemasan.</small></section>`;
      document.getElementById("fish-cast").addEventListener("click",startCast);
    }
    modal.classList.remove("hidden");window.MagikaJournal?.visit?.("Jeti");
  }
  function startCast(){
    if(!energy.spend(COST)){openJeti();return;}
    content.innerHTML=`<section class="fish-panel fish-game"><div class="fish-hero">🎣</div><h3>Seekor ikan menghampiri…</h3><p>Perhatikan penanda yang bergerak. Sambar pada saat yang tepat!</p><div class="fish-meter"><i class="fish-target"></i><i class="fish-marker" id="fish-marker"></i></div><div class="fish-meter-labels"><span>Terlepas</span><span>Kawasan sasaran</span><span>Terlepas</span></div><button type="button" class="action fish-cast" id="fish-hook">Sambar!</button><small class="fish-hint">Lontaran ini menggunakan ${COST} tenaga.</small></section>`;
    const marker=document.getElementById("fish-marker"),bar=content.querySelector(".fish-meter"),button=document.getElementById("fish-hook");
    let ended=false;
    button.addEventListener("click",()=>{
      if(ended)return;ended=true;
      const m=marker.getBoundingClientRect(),b=bar.getBoundingClientRect(),t=bar.querySelector(".fish-target").getBoundingClientRect();
      const markerCenter=m.left+m.width/2,targetCenter=t.left+t.width/2;
      const success=Math.abs(markerCenter-targetCenter)<=(t.width/2+m.width/2);
      if(success)catchFish();else showMiss();
    });
  }
  function chooseFish(){
    const total=fish.reduce((n,x)=>n+x.weight,0);let roll=Math.random()*total;
    for(const f of fish){roll-=f.weight;if(roll<=0)return f;}
    return fish[0];
  }
  function catchFish(){
    const f=chooseFish(),amount=f.id==="keli"||f.id==="haruan"?1+Math.floor(Math.random()*2):1;
    if(!inventory.add(f.id,amount)){showMiss("Beg Simpanan tidak dapat menerima hasil tangkapan.");return;}
    window.MagikaXP?.award?.(3,"Berjaya memancing");window.MagikaSkills?.award?.("fishing",5);window.MagikaJournal?.event?.("fish",amount);
    content.innerHTML=`<section class="fish-result"><div class="fish-catch-icon">${f.icon}</div><h3>✦ Berjaya memancing!</h3><p>${amount} × <b>${esc(f.name)}</b></p><span class="fish-rarity">${f.rarity}</span><small>Hasil tangkapan telah dimasukkan ke dalam Beg Simpanan.</small><button type="button" class="action" id="fish-again">Terus memancing</button><button type="button" class="fish-close" id="fish-finish">Selesai</button></section>`;
    document.getElementById("fish-again").addEventListener("click",openJeti);
    document.getElementById("fish-finish").addEventListener("click",()=>modal.classList.add("hidden"));
  }
  function showMiss(message="Ikan terlepas! Cuba lagi dengan lontaran seterusnya."){
    content.innerHTML=`<section class="fish-result"><div class="fish-catch-icon">💦</div><h3>Tangkapan terlepas</h3><p>${esc(message)}</p><small>Tenaga berbaki: ${energy.get()}/100</small><button type="button" class="action" id="fish-again">Cuba lagi</button><button type="button" class="fish-close" id="fish-finish">Selesai</button></section>`;
    document.getElementById("fish-again").addEventListener("click",openJeti);
    document.getElementById("fish-finish").addEventListener("click",()=>modal.classList.add("hidden"));
  }
  const action=document.getElementById("interaction-action");
  action.addEventListener("click",e=>{
    if(document.getElementById("interaction-title")?.textContent?.trim()!=="Jeti")return;
    e.preventDefault();e.stopImmediatePropagation();openJeti();
  },true);
  window.MagikaFishing={open:openJeti,cast:startCast,fish:()=>fish.map(x=>({...x}))};
})();