(()=> {
 const KEY="magika.player.xp.v1";
 const ranks=[
  [1,9,"Pengembara Baharu"],[10,19,"Pengembara"],[20,29,"Pengembara Terlatih"],
  [30,39,"Pengembara Mahir"],[40,49,"Tokoh Pekan"],[50,59,"Wira Seri Mahkota"],
  [60,69,"Wira Tersohor"],[70,79,"Legenda"],[80,89,"Legenda Agung"],
  [90,99,"Tokoh Tujuh Mahkota"],[100,100,"Legenda MAGIKA"]
 ];
 let state={xp:0,claimed:{}};
 try{const saved=JSON.parse(localStorage.getItem(KEY));if(saved&&Number.isFinite(saved.xp))state={xp:Math.max(0,saved.xp),claimed:saved.claimed||{}};}catch(e){}
 const threshold=level=>100+(level-1)*25;
 function levelFromXP(total){let level=1,remaining=total;while(level<100&&remaining>=threshold(level)){remaining-=threshold(level);level++;}return level;}
 function rankFor(level){return ranks.find(([min,max])=>level>=min&&level<=max)?.[2]||"Pengembara Baharu";}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
 function render(){
  const level=levelFromXP(state.xp),rank=rankFor(level);
  let used=state.xp,within=0,need=0;
  for(let n=1;n<level;n++)used-=threshold(n);
  within=used;need=level<100?threshold(level):0;
  const label=document.getElementById("player-level");
  if(label)label.textContent="Tahap "+level+" · "+rank;
  const fill=document.getElementById("player-xp-fill"),value=document.getElementById("player-xp-value");
  if(fill)fill.style.width=(level>=100?100:Math.min(100,within/need*100))+"%";
  if(value)value.textContent=level>=100?"MAX":within+" / "+need+" XP";
  const bar=document.getElementById("player-xp");
  if(bar)bar.setAttribute("aria-label",level>=100?"Tahap maksimum":"Pengalaman "+within+" daripada "+need+" XP");
 }
 function award(amount,reason="Pengalaman"){
  if(!Number.isFinite(amount)||amount<=0)return false;
  const before=levelFromXP(state.xp);state.xp+=Math.floor(amount);save();render();
  const after=levelFromXP(state.xp);
  if(after>before){const label=document.getElementById("player-level");if(label)label.classList.add("level-up");setTimeout(()=>label?.classList.remove("level-up"),1800);if(before<5&&after>=5){window.dispatchEvent(new CustomEvent("magika:level-five"));}}
  return true;
 }
 function awardOnce(id,amount,reason="Penerokaan"){
  if(!id||state.claimed[id])return false;
  state.claimed[id]=true;save();return award(amount,reason);
 }
 function getState(){const level=levelFromXP(state.xp);let spent=0;for(let n=1;n<level;n++)spent+=threshold(n);return{xp:state.xp,level,rank:rankFor(level),currentXP:state.xp-spent,nextLevelXP:level<100?threshold(level):0};}
 window.MagikaXP={award,awardOnce,getState,render,threshold};
 render();
})();