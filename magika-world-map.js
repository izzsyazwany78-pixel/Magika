(()=> {
 const KEY="magika.world-map.v1";
 const modal=document.getElementById("modal"),title=document.getElementById("modal-title"),content=document.getElementById("modal-content");
 if(!modal||!title||!content)return;
 const realms=[
  {id:"pekan",name:"Pekan Seri Purnama",kingdom:"Kerajaan Seri Mahkota",desc:"Tempat permulaan pengembaraanmu.",open:true,x:34.2,y:65.8,icon:"⌂"},
  {id:"seri-mahkota",name:"Kota Seri Mahkota",kingdom:"Kerajaan Seri Mahkota",desc:"Ibu kota kerajaan dan pusat pemerintahan, perdagangan serta urusan diraja.",open:false,level:5,letter:true,x:38.8,y:31,icon:"♛"},
  {id:"nur-kayangan",name:"Kerajaan Nur Kayangan",desc:"Wilayah kayangan yang diselubungi cahaya, awan tinggi dan rahsia purba.",x:54.4,y:22,icon:"✧"},
  {id:"teluk-sri-bayu",name:"Kerajaan Teluk Sri Bayu",desc:"Negeri pesisir dengan teluk luas, pelabuhan dan kehidupan maritim.",x:54.5,y:66,icon:"⚓"},
  {id:"api-naga",name:"Kerajaan Api Naga",desc:"Wilayah gunung berapi, naga dan logam berharga.",x:87.8,y:42,icon:"♨"},
  {id:"awan-kencana",name:"Kerajaan Awan Kencana",desc:"Tanah tinggi yang megah, disinari cahaya keemasan di balik awan.",x:75.8,y:24,icon:"☁"},
  {id:"bayang-sakti",name:"Kerajaan Bayang Sakti",desc:"Wilayah misteri yang menyimpan ilmu lama dan kuasa tersembunyi.",x:82.2,y:65,icon:"☾"},
  {id:"taman-indera",name:"Kerajaan Taman Indera",desc:"Negeri taman indah yang kaya dengan flora, fauna dan keajaiban alam.",x:63.6,y:44,icon:"❀"}
 ];
 let selected="pekan",active=loadActive();
 function loadActive(){try{return localStorage.getItem(KEY)==="seri-mahkota"?"seri-mahkota":"pekan"}catch(e){return"pekan"}}
 function saveActive(v){active=v;try{localStorage.setItem(KEY,v)}catch(e){}}
 function inviteReceived(){return !!window.MagikaPost?.hasRoyalInvitation?.()}
 function level(){return window.MagikaXP?.getState?.().level||1}
 function canEnterCity(){return level()>=5&&inviteReceived()}
 function cityUnlocked(){return canEnterCity()||active==="seri-mahkota"}
 function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
 function render(){
  const cityReady=canEnterCity(),isUnlocked=active==="seri-mahkota"||cityReady;
  const nodes=realms.map(r=>{
   const available=r.id==="pekan"||(r.id==="seri-mahkota"&&isUnlocked);
   const current=r.id===active;
   return '<button class="wm-node '+(available?"available":"locked")+(current?" current":"")+'" style="--x:'+r.x+'%;--y:'+r.y+'%" data-realm="'+r.id+'" '+'><span class="wm-node-icon">'+(r.icon||(r.id==="pekan"?"⌂":r.id==="seri-mahkota"?"♛":"🔒"))+'</span><b>'+esc(r.name)+'</b><small>'+(available?(current?"Sedang diterokai":"Boleh dilawati"):"Akan Datang")+'</small></button>';
  }).join("");
  const reqLevel=level()>=5,reqLetter=inviteReceived();
  content.innerHTML='<section class="world-map-ui"><div class="wm-map-art" role="group" aria-label="Peta Dunia MAGIKA"><div class="wm-compass">✥<small>UTARA</small></div><div class="wm-route"></div>'+nodes+'</div><aside class="wm-detail"><div class="wm-kicker">WILAYAH MAGIKA · TUJUH KERAJAAN</div><h3 id="wm-detail-title"></h3><p id="wm-detail-desc"></p><div class="wm-req"><b>Syarat Pembukaan Kota Seri Mahkota</b><span class="'+(reqLevel?"done":"")+'">'+(reqLevel?"✓":"○")+' Capai Tahap 5 <small>(Tahap semasa: '+level()+')</small></span><span class="'+(reqLetter?"done":"")+'">'+(reqLetter?"✓":"○")+' Terima Surat Jemputan Diraja</span></div><p class="wm-status" id="wm-status"></p><button class="wm-travel" id="wm-travel" '+(isUnlocked?"":"disabled")+'>'+(isUnlocked?(active==="seri-mahkota"?"Kembali ke Pekan":"Pergi ke Kota"):"Kota Masih Terkunci")+'</button></aside><div class="wm-legend"><span>✦ Boleh dilawati</span><span>🔒 Akan datang</span><span>⋯ Laluan perjalanan</span></div></section>';
  content.querySelectorAll("[data-realm]").forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.realm;updateDetail()}));
  document.getElementById("wm-travel").addEventListener("click",travel);
  updateDetail();
 }
 function updateDetail(){
  const r=realms.find(x=>x.id===selected)||realms[0],available=r.id==="pekan"||r.id==="seri-mahkota"&&cityUnlocked();
  document.getElementById("wm-detail-title").textContent=r.name;
  document.getElementById("wm-detail-desc").textContent=r.desc;
  const status=document.getElementById("wm-status"),button=document.getElementById("wm-travel");
  if(r.id==="seri-mahkota"&&!cityUnlocked()){status.textContent="Kota hanya boleh dibuka selepas mencapai Tahap 5 dan menerima Surat Jemputan Diraja di Balai Pos.";button.disabled=true;button.textContent="Kota Masih Terkunci"}
  else if(!available){status.textContent="Wilayah ini akan dibuka dalam pengembangan MAGIKA yang akan datang.";button.disabled=true;button.textContent="Akan Datang"}
  else{status.textContent=r.id==="pekan"?"Kawasan permulaan pengembaraan.": "Syarat dipenuhi. Kota Seri Mahkota kini boleh diterokai.";button.disabled=false;button.textContent=r.id==="pekan"?"Pergi ke Pekan":"Pergi ke Kota"}
 }
 function travel(){
  if(selected==="seri-mahkota"&&!cityUnlocked())return;
  if(!["pekan","seri-mahkota"].includes(selected))return;
  if(selected==="seri-mahkota"&&window.MagikaCityPrologue){window.MagikaCityPrologue.transition(()=>{saveActive(selected);applyWorld();close();window.MagikaHangTuahStory?.onCityEntered?.()});return;}
  saveActive(selected);applyWorld();close();
 }
 function applyWorld(){
  const isCity=active==="seri-mahkota";
  const status=document.querySelector(".world-status");
  if(status){const b=status.querySelector("b");if(b)b.textContent=isCity?"KOTA SERI MAHKOTA":"PEKAN SERI PURNAMA";}
  const art=document.getElementById("map-artwork");
  if(art){art.src=isCity?"assets/world-map/kota-seri-mahkota.webp":"assets/pekan-seri-purnama-single.webp";art.alt=isCity?"Peta Kota Seri Mahkota":"Peta Pekan Seri Purnama";}
  const layer=document.getElementById("building-hotspots");
  if(layer){
   if(isCity){layer.innerHTML=[
    ["Istana Kencana",50,27,"Kediaman Sultan Arman Shah dan Sultanah Seri Melur."],
    ["Rumah Hang Tuah",27,40,"Kediaman Laksamana Hang Tuah."],
    ["Rumah Bawang Putih & Bawang Merah",27,69,"Kediaman dua saudari dan lokasi storyline mereka."],
    ["Pasar Seri Mahkota",51,61,"Pasar utama dengan kategori barangan yang lebih luas."],
    ["Makmal Alchemy",78,49,"Tempat mempelajari resipi, menghasilkan ramuan dan bereksperimen."],
    ["Gunung Ledang",82,22,"Kawasan quest Puteri Gunung Ledang."]
   ].map(x=>'<button class="building-button" style="--x:'+x[1]+'%;--y:'+x[2]+'%" data-building="'+esc(x[0])+'" data-desc="'+esc(x[3])+'"><span>✦</span>'+esc(x[0])+'</button>').join("");}
   else if(!layer.querySelector('[data-building="Pasar Seri Purnama"]')){layer.innerHTML=[
    ["Dewan Pekan",35,22,"Balai pertemuan dan tempat pengumuman rasmi pekan.","🏛"],
    ["Ladang",72,20,"Kawasan tanaman dan hasil pertanian penduduk.","🌾"],
    ["Hutan Rimba",52,78,"Kawasan rimba berhampiran pekan.","🌿"],
    ["Pasar Seri Purnama",63,36,"Pasar pekan yang menjual hasil tani, makanan dan barangan dari kota.","🛒"],
    ["Kilang",84,36,"Kilang Beras Seri Purnama. Proses padi menjadi beras dan jual hasil terus di sini.","⚙"],
    ["Kedai Runcit",12,45,"Mak Timah menjual benih, makanan dan barang keperluan.","🏪"],
    ["Klinik",37,45,"Tempat mendapatkan rawatan dan memulihkan kesihatan.","✚"],
    ["Kedai Tukang",29,50,"Bengkel tukang besi. Pak Pandai menerima kerja membaiki perkakas.","⚒"],
    ["Kedai Makan",70,52,"Tempat penduduk menikmati hidangan dan minuman tempatan.","🍲"],
    ["Jeti",13,70,"Tempat nelayan berlabuh dan membawa hasil tangkapan.","⚓"],
    ["Balai Pos",40,68,"Tempat menerima kiriman dan khabar dari luar pekan.","✉"],
    ["Rumah Pemain",78,72,"Rumah kayu milikmu. Beberapa bahagian masih perlu dibaiki.","⌂"]
   ].map(x=>'<button class="building-button" style="--x:'+x[1]+'%;--y:'+x[2]+'%" data-building="'+esc(x[0])+'" data-desc="'+esc(x[3])+'"><span>'+x[4]+'</span>'+esc(x[0])+'</button>').join("");}
   layer.querySelectorAll(".building-button").forEach(b=>b.addEventListener("click",()=>{document.getElementById("interaction-title").textContent=b.dataset.building;document.getElementById("interaction-text").textContent=b.dataset.desc;document.getElementById("interaction").classList.remove("hidden")}));
  }
  const label=document.querySelector(".location-label strong");if(label)label.textContent=isCity?"Kota Seri Mahkota":"Pekan Seri Purnama";
  const sub=document.querySelector(".location-label small");if(sub)sub.textContent=isCity?"KERAJAAN SERI MAHKOTA":"KERAJAAN SERI MAHKOTA";
 }
 function close(){modal.classList.remove("world-map-open");modal.classList.add("hidden")}
 function open(){selected=active;title.textContent="Peta Dunia MAGIKA";render();modal.classList.add("world-map-open");modal.classList.remove("hidden")}
 document.querySelectorAll('[data-panel="Peta"]').forEach(b=>b.addEventListener("click",e=>{e.preventDefault();open()}));
 window.MagikaWorldMap={open,applyWorld,getState:()=>({active,unlocked:cityUnlocked(),level:level(),royalInvitation:inviteReceived()}),refresh:render};
 applyWorld();
 window.addEventListener("magika:level-five",()=>{if(!modal.classList.contains("hidden")&&title.textContent==="Peta Dunia MAGIKA")render()});
 window.addEventListener("storage",e=>{if(e.key==="magika.post.v1"||e.key==="magika.player.xp.v1")render()});
})();