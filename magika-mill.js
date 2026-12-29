(()=> {
  const KEY="magika.rice-mill.v1",BATCH_TIME=180000,INPUT_PER_BATCH=5,SELL_PRICE=60;
  const modal=document.getElementById("modal"),title=document.getElementById("modal-title"),content=document.getElementById("modal-content");
  let state;try{state=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(!state||typeof state.remaining!=="number")state={remaining:0,endsAt:0};
  let batches=1,message="";
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const inv=()=>window.MagikaInventory, wallet=()=>window.MagikaWallet;
  const count=id=>(inv()?.getItems?.()||[]).find(x=>x.id===id)?.qty||0;
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
  function settle(){
    const now=Date.now();let changed=false;
    while(state.remaining>0&&state.endsAt>0&&now>=state.endsAt){
      state.remaining--;state.endsAt+=BATCH_TIME;
      if(!inv()?.add?.("beras",1)){state.remaining=0;state.endsAt=0;message="Ruang simpanan tidak dapat dikemas kini. Sila semak Beg Simpanan.";break;}
      changed=true;window.MagikaXP?.award?.(10,"Memproses beras di kilang");
    }
    if(state.remaining<=0){state.remaining=0;state.endsAt=0;if(changed){message="Beras telah siap diproses dan dimasukkan ke dalam Beg Simpanan.";window.MagikaNotifications?.add?.("Kilang","rice-mill-ready-"+Date.now(),"Beras selesai diproses");}}
    if(changed||state.remaining===0)save();
    return changed;
  }
  function start(){
    settle();const padi=count("padi"),max=Math.floor(padi/INPUT_PER_BATCH),n=Math.max(1,Math.min(max,Number(batches)||1));
    if(state.remaining>0){message="Mesin sedang memproses. Tunggu sehingga giliran semasa selesai.";return render();}
    if(max<1){message="Kau memerlukan sekurang-kurangnya 5 Padi untuk memulakan proses.";return render();}
    if(!inv()?.remove?.("padi",n*INPUT_PER_BATCH)){message="Padi tidak mencukupi.";return render();}
    state.remaining=n;state.endsAt=Date.now()+BATCH_TIME;save();message="Proses dimulakan. Setiap kelompok mengambil masa 3 minit.";render();
  }
  function sell(){
    const qty=count("beras");if(qty<1){message="Belum ada Beras untuk dijual.";return render();}
    if(!inv()?.remove?.("beras",qty)){message="Jualan tidak berjaya.";return render();}
    wallet()?.add?.(qty*SELL_PRICE,"Kilang Beras · Jual "+qty+" Beras");
    message=qty+" Beras berjaya dijual. "+(qty*SELL_PRICE)+" Syiling diterima.";render();
  }
  function render(){
    settle();window.MagikaNotifications?.markSeen?.("Kilang");title.textContent="Kilang Beras Seri Purnama";
    const padi=count("padi"),beras=count("beras"),busy=state.remaining>0;
    const left=busy?Math.max(0,state.endsAt-Date.now()):0,mins=Math.floor(left/60000),secs=Math.floor((left%60000)/1000);
    const progress=busy?Math.max(0,Math.min(100,100-left/BATCH_TIME*100)):0;
    content.innerHTML=`<section class="mill-ui">
      <p class="mill-intro">Padi dari sawah dibersihkan dan dikisar menjadi beras untuk kegunaan penduduk Seri Purnama.</p>
      <div class="mill-machine ${busy?"is-running":""}">
        <div class="mill-machine-top"><span class="mill-wheel">⚙</span><strong>${busy?"Mesin sedang beroperasi":"Mesin pengisar padi"}</strong><span class="mill-status">${busy?"BEROPERASI":"SEDIA"}</span></div>
        <div class="mill-track"><span class="mill-grain">🌾</span><span class="mill-grain">🌾</span><span class="mill-grain">🌾</span><span class="mill-arrow">›</span><span class="mill-output">🍚</span></div>
        <div class="mill-progress"><i style="width:${progress}%"></i></div>
        <div class="mill-timer">${busy?"Masa berbaki: "+String(mins).padStart(2,"0")+":"+String(secs).padStart(2,"0"):"Menunggu kelompok seterusnya"}</div>
      </div>
      <div class="mill-stats"><div><small>Padi dalam beg</small><b>🌾 ${padi}</b></div><div><small>Beras dalam beg</small><b>🍚 ${beras}</b></div><div><small>Harga jual</small><b>${SELL_PRICE} S / unit</b></div></div>
      <div class="mill-process"><h3>Proses Padi</h3><p>5 Padi → 1 Beras · 3 minit bagi setiap kelompok.</p>
        <label class="mill-batch-label">Bilangan kelompok</label>
        <div class="mill-quantity"><button type="button" data-batch="-1" ${busy||batches<=1?"disabled":""}>−</button><b>${batches}</b><button type="button" data-batch="1" ${busy||batches>=Math.floor(padi/INPUT_PER_BATCH)?"disabled":""}>+</button></div>
        <small class="mill-cost">Menggunakan ${batches*INPUT_PER_BATCH} Padi · Menghasilkan ${batches} Beras</small>
        <button type="button" class="mill-start" id="mill-start" ${busy||padi<INPUT_PER_BATCH?"disabled":""}>${busy?"Sedang diproses…":"Mulakan proses"}</button>
      </div>
      <div class="mill-sale"><div><h3>Jual Beras di Kilang</h3><p>Jual terus hasil beras tanpa perlu ke pasar.</p></div><button type="button" id="mill-sell" ${beras<1?"disabled":""}>Jual semua · ${beras*SELL_PRICE} S</button></div>
      ${message?'<p class="mill-message">'+esc(message)+'</p>':""}
      <small class="mill-foot">Proses berjalan mengikut masa sebenar walaupun kau menutup menu atau meninggalkan pekan.</small>
    </section>`;
    content.querySelector("#mill-start")?.addEventListener("click",start);
    content.querySelector("#mill-sell")?.addEventListener("click",sell);
    content.querySelectorAll("[data-batch]").forEach(b=>b.addEventListener("click",()=>{batches=Math.max(1,Math.min(Math.floor(count("padi")/INPUT_PER_BATCH),batches+Number(b.dataset.batch)));render()}));
    modal.classList.remove("hidden");window.MagikaJournal?.visit?.("Kilang");
  }
  const previous=window.openPanel;
  window.openPanel=function(name,desc){if(name==="Kilang"){batches=Math.max(1,Math.min(5,Math.floor(count("padi")/INPUT_PER_BATCH)||1));message="";render();return;}if(typeof previous==="function")return previous(name,desc);};
  setInterval(()=>{if(state.remaining>0){const changed=settle();if(changed&&!modal.classList.contains("hidden")&&title.textContent==="Kilang Beras Seri Purnama")render();else if(!modal.classList.contains("hidden")&&title.textContent==="Kilang Beras Seri Purnama"){const timer=content.querySelector(".mill-timer"),progress=content.querySelector(".mill-progress i");if(timer){const left=Math.max(0,state.endsAt-Date.now());timer.textContent="Masa berbaki: "+String(Math.floor(left/60000)).padStart(2,"0")+":"+String(Math.floor(left%60000/1000)).padStart(2,"0");}if(progress)progress.style.width=Math.max(0,Math.min(100,100-Math.max(0,state.endsAt-Date.now())/BATCH_TIME*100))+"%";}}},1000);
  window.MagikaMill={open:render,getState:()=>({...state})};
})();