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
    const report=window.MagikaDailyReport?.finish?.()||{};
    window.MagikaCalendar.advanceDay();
    const before=energy();
    window.MagikaEnergy.restore(100);
    const after=energy(),d=date();
    title.textContent="Selamat pagi!";
    content.innerHTML=`<section class="rest-result daily-report"><header><small>✦ CATATAN PENGEMBARA ✦</small><h3>Ringkasan Hari Ini</h3><p>${esc((window.MagikaCalendar?.weekdays?.[(d.dayOfYear-1)%7]||"Hari baharu")+" · "+d.day+" "+d.monthName+" · Tahun "+d.year)}</p></header><div class="daily-report-grid"><article><b>Hasil rimba</b><strong>${report.gathered||0}</strong><small>unit dikutip</small></article><article><b>Hasil jeti</b><strong>${report.fish||0}</strong><small>ikan ditangkap</small></article><article><b>Hasil ladang</b><strong>${report.harvest||0}</strong><small>tuaian</small></article><article><b>Kraftangan</b><strong>${report.crafted||0}</strong><small>barang dihasilkan</small></article><article><b>Pendapatan perniagaan</b><strong>+${report.businessIncome||0} S</strong><small>jualan kaunter</small></article><article><b>Pendapatan lain</b><strong>+${report.earned||0} S</strong><small>Syiling diterima</small></article><article><b>Jumlah wang keluar</b><strong>−${report.spent||0} S</strong><small>perbelanjaan</small></article><article><b>Pengalaman diperoleh</b><strong>+${report.xp||0} XP</strong><small>sepanjang hari</small></article></div><em>“Setiap langkah meninggalkan cerita. Setiap hari membawa takdir baharu.”</em><button type="button" class="action" id="rest-done">Mulakan Hari Baharu</button></section>`;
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