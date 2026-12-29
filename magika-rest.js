(()=> {
  const modal=document.getElementById("modal");
  const title=document.getElementById("modal-title");
  const content=document.getElementById("modal-content");
  const interactionAction=document.getElementById("interaction-action");
  const energyBar=document.querySelector(".meter .energy");
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function energy(){return window.MagikaEnergy?.get?.()??0;}
  function date(){return window.MagikaCalendar?.get?.()??{day:1,monthName:"Cempaka",year:1,time:"08:00"};}
  function openHome(){
    title.textContent="Rumah Pemain";
    const e=energy(),d=date();
    content.innerHTML=`<section class="rest-panel"><div class="rest-emblem">⌂</div><h3>Rumah Kayu Pengembara</h3><p>Setelah penat mengembara, pulanglah ke rumah untuk melelapkan mata dan memulihkan tenaga.</p><div class="rest-status"><span>✧ Tenaga</span><strong>${e}/100</strong><div class="rest-track"><i style="width:${e}%"></i></div></div><div class="rest-date">Tahun ${d.year} · ${esc(d.day+" "+d.monthName)} · ${esc(d.time||"06:00")}</div><button type="button" class="action" id="rest-sleep">Tidur sehingga pagi</button><small class="rest-note">Tidur akan membawa hari keesokan bermula pada jam 6:00 pagi dan memulihkan tenaga sepenuhnya.</small></section>`;
    content.querySelector("#rest-sleep").addEventListener("click",sleep);
    modal.classList.remove("hidden");window.MagikaJournal?.visit?.("Rumah Pemain");
  }
  function sleep(){
    if(!window.MagikaCalendar||!window.MagikaEnergy)return;
    window.MagikaJournal?.visit?.("Rumah Pemain");
    window.MagikaCalendar.advanceDay();
    const before=energy();
    window.MagikaEnergy.restore(100);
    const after=energy(),d=date();
    title.textContent="Selamat pagi!";
    content.innerHTML=`<section class="rest-result"><div class="rest-emblem">☀</div><h3>Hari baharu menjelma</h3><p>Kau bangun dengan tubuh yang segar setelah berehat semalaman.</p><div class="rest-result-date">${esc(d.day+" "+d.monthName)} · Tahun ${d.year} · ${esc(d.time||"06:00")}</div><div class="rest-energy-change">Tenaga: <b>${before}/100</b> → <b>${after}/100</b></div><div class="rest-track"><i style="width:${after}%"></i></div><button type="button" class="action" id="rest-done">Teruskan pengembaraan</button></section>`;
    content.querySelector("#rest-done").addEventListener("click",()=>modal.classList.add("hidden"));
    if(energyBar)energyBar.style.width=after+"%";
  }
  interactionAction.addEventListener("click",e=>{
    if(document.getElementById("interaction-title")?.textContent?.trim()!=="Rumah Pemain")return;
    e.preventDefault();e.stopImmediatePropagation();openHome();
  },true);
  document.querySelectorAll('[data-panel="Rumah"]').forEach(button=>button.addEventListener("click",e=>{
    e.preventDefault();e.stopImmediatePropagation();openHome();
  },true));
  window.MagikaRest={open:openHome,sleep};
})();