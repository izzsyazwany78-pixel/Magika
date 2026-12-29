(()=> {
 const KEY="magika.location-notifications.v1";
 let events=[];try{const saved=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(saved))events=saved;}catch(e){}
 const buttons=[...document.querySelectorAll(".building-button")];
 function save(){try{localStorage.setItem(KEY,JSON.stringify(events));}catch(e){}}
 function render(){
  buttons.forEach(button=>{
   const name=button.dataset.building;
   const count=events.filter(x=>x.location===name).length;
   let badge=button.querySelector(".location-notification-badge");
   if(count&&!badge){badge=document.createElement("b");badge.className="location-notification-badge";badge.setAttribute("aria-label","Notifikasi baharu");button.appendChild(badge);}
   if(badge){badge.textContent=count>9?"9+":String(count);badge.hidden=!count;}
   button.classList.toggle("has-notification",count>0);
  });
 }
 function add(location,id,label){
  if(!location||!id||events.some(x=>x.id===id&&x.location===location))return;
  events.push({location,id,label:label||"Perkara baharu",createdAt:Date.now()});save();render();
 }
 function remove(location,id){events=events.filter(x=>!(x.location===location&&x.id===id));save();render();}
 function markSeen(location){events=events.filter(x=>x.location!==location);save();render();}
 function get(location){return events.filter(x=>!location||x.location===location).map(x=>({...x}));}
 window.MagikaNotifications={add,remove,markSeen,get,refresh:render};
 render();
})();