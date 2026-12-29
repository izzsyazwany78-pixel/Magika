(()=> {
  const inventory=window.MagikaInventory,modal=document.getElementById("modal"),title=document.getElementById("modal-title"),content=document.getElementById("modal-content");
  if(!inventory)return;
  const KEY="magika.farming.plots.v1",DAY_KEY="magika.farming.day.v1",PLOT_COUNT=6,GROW_DAYS=3;
  const empty=()=>({crop:null,days:0,watered:false});
  let plots=loadPlots(),farmDay=loadDay();
  function loadPlots(){try{const x=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(x))return Array.from({length:PLOT_COUNT},(_,i)=>({...empty(),...(x[i]||{})}));}catch(e){}return Array.from({length:PLOT_COUNT},empty);}
  function loadDay(){try{const n=Number(localStorage.getItem(DAY_KEY));return Number.isInteger(n)&&n>=1?n:1;}catch(e){return 1;}}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(plots));localStorage.setItem(DAY_KEY,String(farmDay));}catch(e){}}
  function seedCount(){return inventory.getItems().filter(x=>x.id==="benih_padi").reduce((n,x)=>n+x.qty,0);}
  function paddyCount(){return inventory.getItems().filter(x=>x.id==="padi").reduce((n,x)=>n+x.qty,0);}
  function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function status(p){if(!p.crop)return "Tanah kosong";if(p.days>=GROW_DAYS)return "Sedia dituai";return p.watered?"Sudah disiram":"Perlu disiram";}
  function icon(p){if(!p.crop)return "🟫";if(p.days>=GROW_DAYS)return "🌾";return p.days===0?"🌱":p.days===1?"🌿":"🌾";}
  function render(){
    const cards=plots.map((p,i)=>`<article class="farm-plot ${p.crop?"planted":""} ${p.days>=GROW_DAYS?"mature":""}"><div class="farm-plot-icon">${icon(p)}</div><strong>Petak ${i+1}</strong><span class="farm-status">${status(p)}</span>${p.crop?`<div class="farm-progress"><i style="width:${Math.min(100,p.days/GROW_DAYS*100)}%"></i></div><small>Hari tumbesaran: ${p.days}/${GROW_DAYS}</small>`: `<small>Tanam benih padi</small>`}<button type="button" data-plot="${i}" ${p.crop&&p.days<GROW_DAYS&&p.watered?"disabled":""}>${!p.crop?"Tanam":p.days>=GROW_DAYS?"Tuai":p.watered?"Menunggu hari":"Siram"}</button></article>`).join("");
    content.innerHTML=`<section class="farm-ui"><div class="farm-intro"><p>Usahakan sawah kecilmu. Tanam benih, siram setiap hari dan tuai apabila padi matang.</p><div class="farm-stats"><span>✦ Hari ladang <b>${farmDay}</b></span><span>🌱 Benih <b>${seedCount()}</b></span><span>🌾 Padi <b>${paddyCount()}</b></span></div></div><div class="farm-grid">${cards}</div><div class="farm-day-control"><p>Tanaman yang disiram akan membesar apabila hari berikutnya tiba.</p><button type="button" class="action" id="farm-next-day">Tunggu sehari →</button></div><small class="farm-note">Nota ujian: masa ladang ini sementara dan akan disambungkan kepada kalendar dunia apabila sistem hari MAGIKA siap. Aktiviti ladang belum menggunakan tenaga.</small></section>`;
    content.querySelectorAll("[data-plot]").forEach(b=>b.addEventListener("click",()=>act(Number(b.dataset.plot))));
    document.getElementById("farm-next-day").addEventListener("click",nextDay);
  }
  function act(i){
    const p=plots[i];if(!p)return;
    if(!p.crop){
      if(!inventory.remove("benih_padi",1)){render();return;}
      p.crop="padi";p.days=0;p.watered=false;
    }else if(p.days>=GROW_DAYS){
      const amount=3+Math.floor(Math.random()*3);
      inventory.add("padi",amount);
      const bonus=Math.random()<.25?1:0;
      if(bonus)inventory.add("benih_padi",bonus);
      plots[i]=empty();save();
      showNotice("Hasil tuaian diperoleh",`Kau menuai ${amount} Padi${bonus?" dan menemui 1 Benih Padi":""}.`);
      return;
    }else if(!p.watered){p.watered=true;}
    save();render();
  }
  function nextDay(){
    farmDay++;
    plots.forEach(p=>{if(p.crop&&p.watered&&p.days<GROW_DAYS){p.days++;p.watered=false;}});
    save();render();
  }
  function showNotice(head,body){
    content.innerHTML=`<section class="farm-notice"><div>🌾</div><h3>${esc(head)}</h3><p>${esc(body)}</p><button type="button" class="action" id="farm-return">Kembali ke sawah</button></section>`;
    document.getElementById("farm-return").addEventListener("click",render);
  }
  function openFarm(){title.textContent="Ladang Seri Purnama";render();modal.classList.remove("hidden");}
  document.getElementById("interaction-action").addEventListener("click",e=>{
    if(document.getElementById("interaction-title")?.textContent?.trim()!=="Ladang")return;
    e.preventDefault();e.stopImmediatePropagation();openFarm();
  },true);
  window.MagikaFarming={open:openFarm,getState:()=>({day:farmDay,plots:plots.map(p=>({...p}))}),advanceDay:nextDay};
})();