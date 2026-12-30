const canvas=document.getElementById("world"),ctx=canvas.getContext("2d");
const mapElement=document.getElementById("map-artwork");
const hotspotLayer=document.getElementById("building-hotspots");

// Illustrated map layer: upload the approved clean background to this exact path.
const mapArtwork=new Image();
mapArtwork.src="assets/pekan-seri-purnama-single.webp";
let artworkReady=false;
mapArtwork.onload=()=>{artworkReady=true;draw()};
mapArtwork.onerror=()=>{artworkReady=false;draw()};

// Hotspots are normalized to the artwork, so they remain aligned at every screen size.
const artworkHotspots=[
 {name:"Dewan Pekan",x:.34,y:.22,desc:"Balai pertemuan dan tempat pengumuman rasmi pekan."},
 {name:"Kedai Runcit Mak Timah",x:.12,y:.48,desc:"Mak Timah menjual benih, makanan dan barang keperluan."},
 {name:"Kedai Pak Pandai",x:.27,y:.57,desc:"Bengkel tukang besi. Pak Pandai menerima kerja membaiki perkakas."},
 {name:"Klinik",x:.36,y:.48,desc:"Tempat mendapatkan rawatan dan memulihkan kesihatan."},
 {name:"Pasar Seri Purnama",x:.58,y:.43,desc:"Pasar pekan yang menjual hasil tani, makanan dan barangan dari kota."},
 {name:"Kedai Makan",x:.72,y:.56,desc:"Tempat penduduk menikmati hidangan dan minuman tempatan."},
 {name:"Jeti",x:.10,y:.73,desc:"Tempat nelayan berlabuh dan membawa hasil tangkapan."},
 {name:"Balai Pos",x:.42,y:.70,desc:"Tempat menerima kiriman dan khabar dari luar pekan."},
 {name:"Rumah Pemain",x:.82,y:.72,desc:"Rumah kayu milikmu. Beberapa bahagian masih perlu dibaiki."},
 {name:"Ladang",x:.68,y:.20,desc:"Kawasan tanaman dan hasil pertanian penduduk."},
 {name:"Kilang",x:.87,y:.39,desc:"Kawasan pemprosesan hasil dan barangan pekan."}
];
function getArtworkRect(w,h){
 // The artwork is rendered once, edge-to-edge in the canvas.
 return {x:0,y:0,width:w,height:h};
}
function drawArtwork(w,h){
 // The single map is an HTML image behind this transparent interaction canvas.
}

let zoom=1,offsetX=0,offsetY=0,selected=null;
const places=[
{name:"Rumah Permulaan",kind:"house",x:-205,y:100,desc:"Rumah kayu milikmu. Beberapa bahagian masih perlu dibaiki."},
{name:"Pasar Purnama",kind:"market",x:115,y:-105,desc:"Pasar pekan yang menjual hasil tani dan keperluan harian."},
{name:"Kedai Runcit Mak Timah",kind:"shop",x:275,y:5,desc:"Mak Timah menjual benih, makanan dan barang keperluan."},
{name:"Kedai Pak Pandai",kind:"forge",x:245,y:180,desc:"Bengkel tukang besi. Bunyi tempaan kedengaran dari dalam."},
{name:"Warung Seri Purnama",kind:"inn",x:-5,y:190,desc:"Warung Cik Suri. Penduduk singgah untuk makan dan berbual."},
{name:"Jeti Purnama",kind:"dock",x:-290,y:-100,desc:"Jeti kecil tempat Awang dan nelayan membawa hasil tangkapan."},
{name:"Balai Pekan",kind:"hall",x:-20,y:-245,desc:"Tempat penduduk berkumpul dan menerima pengumuman."}
];
const npcs=[
{name:"Mak Timah",x:300,y:65,artX:.15,artY:.49,desc:"Assalamualaikum, anakanda! Silakan singgah. Ada barang baharu tiba dari kota."},
{name:"Pak Pandai",x:300,y:225,artX:.27,artY:.57,desc:"Hendak membaiki perkakas? Bawa kemari, biar hamba periksa."},
{name:"Awang",x:-315,y:-45,artX:.10,artY:.73,desc:"Air sungai tenang hari ini. Elok benar untuk turun menjala."},
{name:"Cik Suri",x:35,y:230,artX:.72,artY:.56,desc:"Singgahlah dahulu. Hamba baru sahaja mengangkat kuih dari dapur."}
];
let gameMinutes=8*60, lastClockTick=Date.now();
function currentGameHour(){return Math.floor(gameMinutes/60)%24}
function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);ctx.setTransform(d,0,0,d,0,0);draw()}
function iso(x,y){return{x:(x-y)*.72,y:(x+y)*.38}}
function polygon(points,fill,stroke=null,width=1){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
function ellipse(x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()}
function drawGround(w,h){
 const g=ctx.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#9db783");g.addColorStop(1,"#668c68");ctx.fillStyle=g;ctx.fillRect(-w,-h,w*2,h*2);
 for(let y=-520;y<520;y+=48)for(let x=-650;x<650;x+=58){const p=iso(x,y);ctx.fillStyle=((Math.floor(x/58)+Math.floor(y/48))%2)?"#ffffff08":"#254c3210";ctx.beginPath();ctx.moveTo(p.x,p.y-10);ctx.lineTo(p.x+20,p.y);ctx.lineTo(p.x,p.y+10);ctx.lineTo(p.x-20,p.y);ctx.closePath();ctx.fill()}
}
function drawRiver(){const pts=[iso(-520,-190),iso(-435,-240),iso(430,250),iso(500,310),iso(440,350),iso(-485,-120)];polygon(pts,"#5c9292");ctx.strokeStyle="#a8c8b0";ctx.lineWidth=3;ctx.globalAlpha=.55;for(let i=0;i<8;i++){let x=-250+i*75;let p=iso(x,x*.55);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+27,p.y+8);ctx.stroke()}ctx.globalAlpha=1}
function drawRoad(){const a=iso(-420,180),b=iso(410,-230),c=iso(470,-160),d=iso(-360,255);polygon([a,b,c,d],"#c7b58b");ctx.strokeStyle="#e8d8ae";ctx.lineWidth=2;ctx.setLineDash([8,9]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(c.x,c.y);ctx.stroke();ctx.setLineDash([])}
function drawTree(x,y,scale=1){const p=iso(x,y);ellipse(p.x+2,p.y+13,12*scale,5*scale,"#36563b66");ctx.fillStyle="#725038";ctx.fillRect(p.x-3*scale,p.y-8*scale,6*scale,24*scale);ellipse(p.x,p.y-18*scale,17*scale,19*scale,"#245b40");ellipse(p.x-8*scale,p.y-25*scale,10*scale,11*scale,"#39764b");ellipse(p.x+8*scale,p.y-27*scale,9*scale,10*scale,"#326b46");ellipse(p.x+3*scale,p.y-12*scale,8*scale,9*scale,"#477f50")}
function drawHouse(o){const p=iso(o.x,o.y),s=o.kind==="hall"?1.12:1;ctx.save();ctx.translate(p.x,p.y);ctx.scale(s,s);ellipse(0,9,49,17,"#344d3866");
 const wall=o.kind==="forge"?"#98704b":o.kind==="market"?"#b88b55":o.kind==="hall"?"#c29b61":"#bd925b";
 polygon([{x:-37,y:-43},{x:0,y:-26},{x:37,y:-43},{x:37,y:4},{x:0,y:22},{x:-37,y:4}],wall,"#e0bd7c",1.5);
 polygon([{x:-37,y:-43},{x:0,y:-26},{x:0,y:22},{x:-37,y:4}], "#a8794d");
 polygon([{x:0,y:-26},{x:37,y:-43},{x:37,y:4},{x:0,y:22}], "#c69b60");
 if(o.kind==="house"){for(let x=-28;x<=28;x+=10){ctx.strokeStyle="#805a3d";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,-37);ctx.lineTo(x,4);ctx.stroke()}}
 ctx.fillStyle="#38281e";ctx.fillRect(-8,-21,16,25);ctx.fillStyle="#e8c87f";ctx.fillRect(-23,-31,10,11);ctx.fillRect(13,-31,10,11);ctx.fillStyle="#315747";ctx.fillRect(-21,-29,6,7);ctx.fillRect(15,-29,6,7);
 let roof=o.kind==="market"?"#87533e":o.kind==="forge"?"#594238":o.kind==="hall"?"#6d4837":"#754936";
 polygon([{x:-45,y:-44},{x:0,y:-78},{x:45,y:-44},{x:0,y:-12}],roof,"#e0bd79",3);
 polygon([{x:0,y:-78},{x:45,y:-44},{x:0,y:-12}], "#694332");
 ctx.strokeStyle="#bd8c54";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-34,-44);ctx.lineTo(0,-69);ctx.lineTo(34,-44);ctx.stroke();
 if(o.kind==="market"){for(let i=-1;i<=1;i++){ctx.fillStyle=i%2?"#d9bd79":"#9c6748";ctx.fillRect(i*17-6,-7,12,8)}}
 if(o.kind==="forge"){ctx.fillStyle="#e8a34c";ellipse(22,-7,5,5,"#e8a34c");ctx.fillStyle="#f7d17c";ellipse(22,-7,2,2,"#f7d17c")}
 ctx.restore();return p
}
function drawStall(x,y){const p=iso(x,y);ellipse(p.x,p.y+8,24,8,"#40543a55");ctx.fillStyle="#79523a";ctx.fillRect(p.x-18,p.y-23,3,29);ctx.fillRect(p.x+15,p.y-23,3,29);polygon([{x:p.x-23,y:p.y-24},{x:p.x,y:p.y-38},{x:p.x+23,y:p.y-24}], "#a64f3e","#e4c47a",2);ctx.fillStyle="#e6cf9b";ctx.fillRect(p.x-20,p.y-23,40,5);ctx.fillStyle="#d8b66b";ellipse(p.x-9,p.y-11,4,4,"#d8b66b");ellipse(p.x+3,p.y-11,4,4,"#8caa61");ellipse(p.x+13,p.y-11,4,4,"#b56a4e")}
function drawBridge(){const p1=iso(-100,-95),p2=iso(65,75);ctx.strokeStyle="#75553b";ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);ctx.stroke();ctx.strokeStyle="#d5b77d";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p1.x,p1.y-5);ctx.lineTo(p2.x,p2.y-5);ctx.stroke()}
function drawNpc(n){const p=iso(n.x,n.y);ellipse(p.x,p.y+18,10,4,"#334c3766");ctx.fillStyle="#294c3c";ctx.fillRect(p.x-7,p.y+2,14,17);ctx.fillStyle="#d9ad73";ellipse(p.x,p.y-5,7,8,"#d9ad73");ctx.fillStyle="#3a2c25";ctx.beginPath();ctx.arc(p.x,p.y-8,7,Math.PI,Math.PI*2);ctx.fill();ctx.fillStyle="#f4e8c9";ctx.font="bold 11px Georgia";ctx.textAlign="center";ctx.shadowColor="#31543c";ctx.shadowBlur=4;ctx.fillText(n.name,p.x,p.y-19);ctx.shadowBlur=0}
function drawArtworkNpc(n,w,h){
 const x=(n.artX-.5)*w,y=(n.artY-.5)*h;
 ctx.save();ctx.translate(x,y);ellipse(0,17,10,4,"#263d3266");
 ctx.fillStyle="#294c3c";ctx.fillRect(-7,1,14,16);
 ctx.fillStyle="#d9ad73";ellipse(0,-6,7,8,"#d9ad73");
 ctx.fillStyle="#3a2c25";ctx.beginPath();ctx.arc(0,-9,7,Math.PI,Math.PI*2);ctx.fill();
 ctx.fillStyle="#fff4d7";ctx.font="bold 11px Georgia";ctx.textAlign="center";ctx.shadowColor="#244432";ctx.shadowBlur=4;ctx.fillText(n.name,0,-20);ctx.shadowBlur=0;ctx.restore()
}
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 ctx.clearRect(0,0,w,h);
 // The map is rendered only by the single HTML image in index.html.
 // Canvas is a transparent interaction layer; never paint a fallback map here.
 mapElement.style.transform=`translate(${offsetX}px,${offsetY}px) scale(${zoom})`;
 hotspotLayer.style.transform=`translate(${offsetX}px,${offsetY}px) scale(${zoom})`;
}
function hitTest(clientX,clientY){const r=canvas.getBoundingClientRect(),w=r.width,h=r.height;
 if(artworkReady){
  const x=(clientX-r.left-w/2-offsetX)/zoom+w/2,y=(clientY-r.top-h/2-offsetY)/zoom+h/2;
  const art=getArtworkRect(w,h);
  const ax=x-art.x,ay=y-art.y;
  if(ax<0||ay<0||ax>art.width||ay>art.height)return null;
  let best=null,bestD=Infinity;
  for(const o of artworkHotspots){const dx=ax-o.x*art.width,dy=ay-o.y*art.height,d=dx*dx+dy*dy;if(d<bestD&&d<(Math.min(art.width,art.height)*.075)**2){best=o;bestD=d}}
  return best
 }
 let x=(clientX-r.left-w/2-offsetX)/zoom,y=(clientY-r.top-h/2-offsetY)/zoom;for(const o of [...npcs,...places]){let p=iso(o.x,o.y);if(Math.abs(x-p.x)<52&&Math.abs(y-p.y)<55)return o}return null}
// Drag the SCREEN viewport to pan the artwork and its location markers together.
// The artwork itself is not independently draggable.
let screenPointer=null,screenDragged=false;
const dragStart={x:0,y:0,offsetX:0,offsetY:0};
const clampPan=()=>{
 const w=canvas.clientWidth,h=canvas.clientHeight;
 const maxX=Math.max(0,(w*(zoom-1))/2),maxY=Math.max(0,(h*(zoom-1))/2);
 offsetX=Math.max(-maxX,Math.min(maxX,offsetX));
 offsetY=Math.max(-maxY,Math.min(maxY,offsetY));
};
canvas.style.touchAction="none";
canvas.addEventListener("pointerdown",e=>{
 if(e.target!==canvas)return;
 screenPointer=e.pointerId;screenDragged=false;
 dragStart.x=e.clientX;dragStart.y=e.clientY;
 dragStart.offsetX=offsetX;dragStart.offsetY=offsetY;
 canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove",e=>{
 if(screenPointer!==e.pointerId)return;
 const dx=e.clientX-dragStart.x,dy=e.clientY-dragStart.y;
 if(!screenDragged&&Math.hypot(dx,dy)>5)screenDragged=true;
 if(!screenDragged)return;
 offsetX=dragStart.offsetX+dx;offsetY=dragStart.offsetY+dy;
 clampPan();draw();
});
function finishScreenPointer(e){
 if(screenPointer!==e.pointerId)return;
 if(!screenDragged){
  selected=hitTest(e.clientX,e.clientY);
  if(selected){
   document.getElementById("interaction-title").textContent=selected.name;
   window.MagikaXP?.awardOnce?.("location:"+selected.name,5,"Meneroka lokasi");
   document.getElementById("interaction-text").textContent=selected.desc;
   document.getElementById("interaction").classList.remove("hidden");
  }
 }
 screenPointer=null;
}
canvas.addEventListener("pointerup",finishScreenPointer);
canvas.addEventListener("pointercancel",e=>{if(screenPointer===e.pointerId)screenPointer=null;});

document.querySelectorAll(".building-button").forEach(button=>button.addEventListener("click",()=>{
 selected={name:button.dataset.building,desc:button.dataset.desc};
 document.getElementById("interaction-title").textContent=selected.name;
 window.MagikaXP?.awardOnce?.("location:"+selected.name,5,"Meneroka lokasi");
 document.getElementById("interaction-text").textContent=selected.desc;
 document.getElementById("interaction").classList.remove("hidden");
}));
document.getElementById("zoom-in").onclick=()=>{zoom=Math.min(2.4,zoom+.15);clampPan();draw()};document.getElementById("zoom-out").onclick=()=>{zoom=Math.max(.65,zoom-.15);clampPan();draw()};document.getElementById("reset-view").onclick=()=>{zoom=1;offsetX=offsetY=0;draw()};
document.getElementById("interaction-close").onclick=()=>document.getElementById("interaction").classList.add("hidden");
document.getElementById("interaction-action").onclick=()=>{const handled=selected&&window.MagikaHangTuahStory?.interact?.(selected.name);if(!handled&&selected)openPanel(selected.name,selected.desc);document.getElementById("interaction").classList.add("hidden")};
const modal=document.getElementById("modal");
// Closing any location menu also dismisses its interaction card and clears selection.
const interactionCard=document.getElementById("interaction");
const clearLocationInteraction=()=>{
  if(modal.classList.contains("hidden")){
    interactionCard.classList.add("hidden");
    selected=null;
  }
};
new MutationObserver(clearLocationInteraction).observe(modal,{attributes:true,attributeFilter:["class"]});

function openPanel(title,desc){document.getElementById("modal-title").textContent=title;let body=desc||"Pilih bahagian untuk diterokai.";if(title==="Beg Simpanan")body="Beg Simpanan · Kapasiti tanpa had\n\nPadi ×24\nKayu ×30\nBunga Cempaka ×12\nIkan Keli ×8\nBijih Besi ×10\n\nIlustrasi item khusus akan ditambah dalam langkah aset.";else if(title==="Rumah")body="Rumah Permulaan\nRumah kayu tradisional milikmu. Di sini kau boleh berehat, menyimpan barang dan menghias ruang.";else if(title==="Profil")body="Pengembara · Tahap 1\nBangsa: belum dipilih\nKerajaan: Seri Mahkota\nSyiling: "+document.getElementById("coins").textContent+" S";document.getElementById("modal-content").innerHTML="<p>"+body.replace(/\n/g,"<br>")+"</p><button class='action' id='modal-ok'>Baik</button>";modal.classList.remove("hidden");document.getElementById("modal-ok").onclick=()=>modal.classList.add("hidden")}
document.querySelectorAll("[data-panel]").forEach(b=>b.addEventListener("click",()=>openPanel(b.dataset.panel)));document.getElementById("modal-close").onclick=()=>modal.classList.add("hidden");modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.add("hidden")});window.addEventListener("resize",resize);resize();