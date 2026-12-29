(()=> {
  const KEY="magika.calendar.v1";
  const months=[
    {name:"Cempaka",season:"Bunga"},{name:"Kenanga",season:"Bunga"},{name:"Melur",season:"Bunga"},
    {name:"Kemuning",season:"Panas"},{name:"Teratai",season:"Panas"},{name:"Seroja",season:"Panas"},
    {name:"Kesidang",season:"Luruh"},{name:"Mawar",season:"Luruh"},{name:"Angsana",season:"Luruh"},
    {name:"Tanjung",season:"Dingin"},{name:"Senduduk",season:"Dingin"},{name:"Bakawali",season:"Dingin"}
  ];
  const weekdays=["Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu","Ahad"];
  const listeners=new Set();
  function fresh(){return {day:1,month:0,year:1,hour:8,minute:0};}
  function valid(x){return x&&Number.isInteger(x.day)&&x.day>=1&&x.day<=28&&Number.isInteger(x.month)&&x.month>=0&&x.month<12&&Number.isInteger(x.year)&&x.year>=1&&Number.isInteger(x.hour)&&x.hour>=0&&x.hour<24&&Number.isInteger(x.minute)&&x.minute>=0&&x.minute<60;}
  function load(){try{const x=JSON.parse(localStorage.getItem(KEY));return valid(x)?x:fresh();}catch(e){return fresh();}}
  let state=load();
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
  function snapshot(){const m=months[state.month];const dayOfYear=state.month*28+state.day-1;return {...state,monthName:m.name,season:m.season,weekday:weekdays[dayOfYear%7],time:String(state.hour).padStart(2,"0")+":"+String(state.minute).padStart(2,"0"),dayOfYear:dayOfYear+1};}
  function notify(){save();const s=snapshot();renderHud(s);listeners.forEach(fn=>{try{fn(s)}catch(e){}});}
  function renderHud(s=snapshot()){
    const time=document.getElementById("world-time");
    if(time)time.textContent=s.time;
    const line=time?.parentElement;
    if(line)line.innerHTML=`${s.day} ${s.monthName} · ${s.weekday} · <b id="world-time">${s.time}</b>`;
    const season=line?.parentElement?.querySelectorAll("span")[1];
    if(season)season.textContent="Musim "+s.season+" · Cerah";
  }
  function advanceTime(minutes){if(!Number.isInteger(minutes)||minutes<1)return false;let total=state.hour*60+state.minute+minutes;while(total>=1440){total-=1440;advanceDay(false);}state.hour=Math.floor(total/60);state.minute=total%60;notify();return true;}
  function advanceDay(emit=true){
    state.day++;if(state.day>28){state.day=1;state.month++;if(state.month>=12){state.month=0;state.year++;}}
    state.hour=6;state.minute=0;
    if(emit)notify();
    return snapshot();
  }
  function openPanel(){
    const modal=document.getElementById("modal"),title=document.getElementById("modal-title"),content=document.getElementById("modal-content");
    const s=snapshot();title.textContent="Kalendar MAGIKA";
    content.innerHTML=`<section class="calendar-panel"><div class="calendar-ornament">✧ ✿ ✧</div><h3>Tahun ${s.year} · ${s.monthName}</h3><div class="calendar-season">Musim ${s.season}</div><div class="calendar-date"><strong>${s.day}</strong><span>${s.weekday}</span><small>${s.time}</small></div><p>Setahun mengandungi 12 bulan. Setiap bulan mempunyai 28 hari.</p><div class="calendar-months">${months.map((m,i)=>`<span class="${i===s.month?"current":""}">${m.name}<small>${m.season}</small></span>`).join("")}</div><div class="calendar-controls"><button type="button" class="action" id="calendar-hour">Majukan 1 jam</button><button type="button" class="action" id="calendar-day">Tunggu sehingga esok</button></div><small class="calendar-note">Masa dan tarikh disimpan secara automatik. Menunggu sehari akan memulakan hari baharu pada jam 6 pagi.</small></section>`;
    content.querySelector("#calendar-hour").addEventListener("click",()=>{advanceTime(60);openPanel();});
    content.querySelector("#calendar-day").addEventListener("click",()=>{advanceDay();openPanel();});
    modal.classList.remove("hidden");
  }
  const status=document.querySelector(".world-status");
  if(status){status.setAttribute("role","button");status.setAttribute("tabindex","0");status.setAttribute("aria-label","Buka kalendar dunia");status.addEventListener("click",openPanel);status.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openPanel();}});}
  window.MagikaCalendar={get:snapshot,advanceTime,advanceDay,onChange(fn){listeners.add(fn);return()=>listeners.delete(fn);},open:openPanel,months:months.map(x=>({...x})),weekdays:[...weekdays]};
  // Fast simulation: 1 real minute advances 10 MAGIKA minutes.
  // A game minute therefore passes every 6 real seconds while the page is open.
  const REAL_MS_PER_GAME_MINUTE=6000;
  let lastRealTick=Date.now(),realRemainder=0;
  setInterval(()=>{
    const now=Date.now();
    const elapsed=Math.max(0,now-lastRealTick);
    lastRealTick=now;
    realRemainder+=elapsed;
    const minutes=Math.floor(realRemainder/REAL_MS_PER_GAME_MINUTE);
    realRemainder%=REAL_MS_PER_GAME_MINUTE;
    if(minutes>0)advanceTime(minutes);
  },1000);
  renderHud();
})();