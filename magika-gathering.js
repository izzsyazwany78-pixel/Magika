(()=> {
  const KEY="magika.player.energy.v1";
  const modal=document.getElementById("modal");
  const title=document.getElementById("modal-title");
  const content=document.getElementById("modal-content");
  const action=document.getElementById("interaction-action");
  const energyBar=document.querySelector(".meter .energy");
  let energy=loadEnergy();
  const activities={
    "Ladang":{
      heading:"Hasil Tuaian",
      intro:"Padi yang menguning menanti untuk dituai.",
      verb:"Tuai padi",
      reward:()=>({id:"padi",qty:2+Math.floor(Math.random()*3)}),
      energy:10
    },
    "Jeti":{
      heading:"Menangkap Ikan",
      intro:"Air sungai tenang. Cuba nasibmu di jeti.",
      verb:"Mula memancing",
      reward:()=>({id:"keli",qty:1+Math.floor(Math.random()*2)}),
      energy:12
    },
    "Hutan Rimba":{
      heading:"Mencari Hasil Rimba",
      intro:"Di celah pepohon, terdapat herba dan kayu yang boleh dikutip.",
      verb:"Meredah rimba",
      reward:()=>{const roll=Math.random();return roll<.4?({id:"herba",qty:1+Math.floor(Math.random()*2)}):roll<.8?({id:"kayu",qty:1+Math.floor(Math.random()*2)}):({id:"batu",qty:1+Math.floor(Math.random()*2)})},
      energy:8
    }
  };
  function loadEnergy(){
    try{const n=Number(localStorage.getItem(KEY));return Number.isFinite(n)&&n>=0&&n<=100?n:100}
    catch(e){return 100}
  }
  function saveEnergy(){try{localStorage.setItem(KEY,String(energy))}catch(e){}}
  function updateEnergy(){if(energyBar)energyBar.style.width=energy+"%";saveEnergy()}
  function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
  function openActivity(place){
    const data=activities[place];
    title.textContent=data.heading;
    content.innerHTML=`
      <section class="gathering-panel">
        <p>${esc(data.intro)}</p>
        <div class="gathering-energy"><span>✧ Tenaga</span><strong>${energy}/100</strong><div class="gathering-track"><i style="width:${energy}%"></i></div></div>
        <p class="gathering-cost">Kos tenaga: <b>${data.energy}</b></p>
        <button class="action gathering-start" id="gather-start" ${energy<data.energy?"disabled":""}>${data.verb}</button>
        <p class="gathering-hint">Hasil akan dimasukkan terus ke dalam Beg Simpanan.</p>
      </section>`;
    modal.classList.remove("hidden");
    document.getElementById("gather-start").addEventListener("click",()=>{
      if(energy<data.energy)return;
      energy-=data.energy;
      const reward=data.reward();
      const added=window.MagikaInventory?.add(reward.id,reward.qty);
      if(!added){energy+=data.energy;return;}
      updateEnergy();
      content.innerHTML=`
        <section class="gathering-result">
          <div class="gathering-result-icon">${reward.id==="padi"?"🌾":reward.id==="keli"?"🐟":reward.id==="herba"?"🌿":reward.id==="batu"?"🪨":"🪵"}</div>
          <h3>Berjaya diperoleh!</h3>
          <p>${reward.qty} × ${esc(reward.id==="padi"?"Padi":reward.id==="keli"?"Ikan Keli":reward.id==="herba"?"Herba Hutan":reward.id==="batu"?"Batu Sungai":"Kayu")}</p>
          <small>Tenaga berbaki: ${energy}/100</small>
          <button class="action" id="gather-done">Selesai</button>
        </section>`;
      document.getElementById("gather-done").addEventListener("click",()=>modal.classList.add("hidden"));
    });
  }
  action.addEventListener("click",e=>{
    const place=document.getElementById("interaction-title")?.textContent?.trim();
    if(!activities[place])return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openActivity(place);
  },true);
  // Expose energy state for later sleep, food and skill systems.
  window.MagikaEnergy={
    get:()=>energy,
    restore:(amount)=>{if(!Number.isFinite(amount)||amount<=0)return false;energy=Math.min(100,energy+amount);updateEnergy();return true;},
    spend:(amount)=>{if(!Number.isFinite(amount)||amount<=0||energy<amount)return false;energy-=amount;updateEnergy();return true;}
  };
  updateEnergy();
})();