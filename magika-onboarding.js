(()=>{
const root=document.getElementById("onboarding"),content=document.getElementById("onboarding-content");
if(!root||!content)return;
const SAVE_KEY="magika.player.v1";
const defaultProfile={name:"",gender:"",heritage:"",skin:"#bd8965",face:"Oval",eyes:"Almond",nose:"Sederhana",lips:"Lembut",hairStyle:"Panjang beralun",hairColor:"#30251f"};
let profile={...defaultProfile},step="welcome";
const heritages=["Melayu","Jawa","Bugis","Minangkabau","Banjar","Orang Laut"];
const skinOptions=[["Sawo matang","#bd8965"],["Kuning langsat","#dfb58c"],["Perang keemasan","#c99768"],["Coklat gelap","#82553d"]];
const hairOptions=[["Hitam arang","#211b19"],["Hitam kopi","#39271f"],["Perang gelap","#68452e"],["Perang keemasan","#a77a43"]];
const escapeHtml=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function avatar(){return '<div class="on-avatar" style="--skin:'+profile.skin+';--hair:'+profile.hairColor+'"><div class="av-hair"></div><div class="av-neck"></div><div class="av-body"></div><div class="av-face"></div><div class="av-eyes"><i></i><i></i></div><div class="av-mouth"></div></div>'}
function preview(){return '<aside class="on-preview">'+avatar()+'<div><div class="on-preview-name">'+escapeHtml(profile.name||"Pengembara")+'</div><div class="on-preview-meta">'+escapeHtml(profile.gender||"Belum dipilih")+' · '+escapeHtml(profile.heritage||"Keturunan belum dipilih")+'</div></div></aside>'}
function button(label,next,secondary=false,disabled=false){return '<button class="on-btn '+(secondary?'secondary':'')+'" data-next="'+next+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}
function shell(kicker,title,body,actions){content.innerHTML='<div class="on-kicker">'+kicker+'</div><h1 class="on-title">'+title+'</h1>'+body+'<div class="on-actions">'+actions+'</div>'}
function render(){
 if(step==="welcome"){
  shell("SEBUAH KISAH DARI ALAM MELAYU","MAGIKA",'<p class="on-copy"><em>Alkisah, di bumi yang diselubungi adat, kesaktian dan rahsia lama, berdirilah tujuh kerajaan yang pernah terikat dalam satu asal-usul.</em></p><p class="on-copy">Di sebalik kemakmuran, tersimpan satu persoalan yang tidak terjawab: apakah yang memisahkan tujuh kerajaan yang dahulu bersatu?</p><div class="on-divider"></div><p class="on-note">Sebuah pengembaraan fantasi Melayu klasik · Kerajaan Seri Mahkota</p>',button("MULAKAN KISAH","story")+ (loadSave()?' '+button("SAMBUNG PERMAINAN","continue",true):''));
 }else if(step==="story"){
  shell("PROLOG · TUJUH ASAL","Ketika Tujuh Kerajaan Bersatu",'<p class="on-copy">Pada zaman yang tidak tercatat dalam kitab manusia, tujuh kerajaan hidup dalam satu ikatan. Setiap kerajaan mempunyai adat, warisan dan rahsianya sendiri, namun semuanya berasal daripada satu sejarah yang sama.</p><p class="on-copy">Namun ikatan itu terlerai. Sempadan berubah, kisah lama menjadi legenda, dan sebab perpisahan mereka semakin dilupakan.</p><div class="on-story-grid"><article class="on-story-card"><b>Warisan</b><p>Setiap kerajaan menyimpan pusaka dan cerita yang diwariskan turun-temurun.</p></article><article class="on-story-card"><b>Misteri</b><p>Rahsia perpisahan tujuh kerajaan masih belum terungkai.</p></article><article class="on-story-card"><b>Permulaan</b><p>Kisahmu bermula di Pekan Seri Purnama, dalam naungan Kerajaan Seri Mahkota.</p></article></div><p class="on-note">Tidak semua legenda menceritakan kebenaran. Selebihnya akan ditemukan sepanjang perjalanan.</p>',button("TERUSKAN","name")+button("KEMBALI","welcome",true));
 }else if(step==="name"){
  shell("PENCIPTAAN WATAK · 1/4","Siapakah namamu?",'<p class="on-copy">Tuliskan nama yang akan dikenali oleh penduduk dan tercatat dalam lembaran kisahmu.</p><div class="on-form"><label class="on-label" for="player-name-input">NAMA PENGEMBARA</label><input class="on-input" id="player-name-input" maxlength="24" placeholder="Contoh: Dara Kirana" value="'+escapeHtml(profile.name)+'"></div>',button("TERUSKAN","gender",false,!profile.name.trim())+button("KEMBALI","story",true));
 }else if(step==="gender"){
  shell("PENCIPTAAN WATAK · 2/4","Pilih rupamu",'<p class="on-copy">Pilih penampilan watak yang akan mewakilimu dalam kisah ini.</p><div class="on-choice-grid"><button class="on-choice '+(profile.gender==="Perempuan"?'selected':'')+'" data-gender="Perempuan"><strong>♀ Perempuan</strong><small>Potret watak perempuan</small></button><button class="on-choice '+(profile.gender==="Lelaki"?'selected':'')+'" data-gender="Lelaki"><strong>♂ Lelaki</strong><small>Potret watak lelaki</small></button></div>',button("TERUSKAN","heritage",false,!profile.gender)+button("KEMBALI","name",true));
 }else if(step==="heritage"){
  shell("PENCIPTAAN WATAK · 3/4","Pilih keturunan",'<p class="on-copy">Pilih asal keturunan watakmu dalam alam Melayu. Pilihan ini membentuk preset rupa dan latar watak, bukan kekuatan atau kelebihan permainan.</p><div class="on-choice-grid">'+heritages.map(x=>'<button class="on-choice '+(profile.heritage===x?'selected':'')+'" data-heritage="'+x+'"><strong>'+x+'</strong><small>Preset rupa boleh diubah selepas ini.</small></button>').join("")+'</div>',button("TERUSKAN","face",false,!profile.heritage)+button("KEMBALI","gender",true));
 }else if(step==="face"){
  shell("PENCIPTAAN WATAK · 4/4","Perincikan wajah",'<div class="on-creator">'+preview()+'<div class="on-fields">'+field("Warna kulit","skin",skinOptions.map(x=>x[0]+"|"+x[1]))+field("Bentuk wajah","face",["Oval","Bulat","Bujur sirih","Hati","Tirus"].map(x=>x)) +field("Bentuk mata","eyes",["Almond","Bulat","Sedikit redup","Seiras"].map(x=>x))+field("Bentuk hidung","nose",["Sederhana","Lurus","Kecil","Lebih lebar"].map(x=>x))+field("Bentuk bibir","lips",["Lembut","Penuh","Nipis","Berbentuk hati"].map(x=>x))+field("Gaya rambut","hairStyle",["Panjang beralun","Lurus paras bahu","Sanggul","Pendek kemas","Ikat belakang"].map(x=>x))+field("Warna rambut","hairColor",hairOptions.map(x=>x[0]+"|"+x[1]))+'</div></div><p class="on-note">Setiap keturunan mempunyai preset permulaan. Semua ciri wajah boleh diubah mengikut pilihanmu.</p>',button("LIHAT WATAK","confirm")+button("KEMBALI","heritage",true));
 }else if(step==="confirm"){
  shell("PENGESAHAN WATAK","Inilah pengembaramu",'<div class="on-creator">'+preview()+'<div class="on-story-card"><b>'+escapeHtml(profile.name)+'</b><p>'+escapeHtml(profile.gender)+' · Keturunan '+escapeHtml(profile.heritage)+'</p><p>Wajah: '+escapeHtml(profile.face)+', mata '+escapeHtml(profile.eyes)+'.</p><p>Kerajaan permulaan: Seri Mahkota.</p><p class="on-note">Selepas pengesahan, perjalanan bermula di Pekan Seri Purnama.</p></div></div>',button("SAHKAN & MASUK KE PEKAN","enter")+button("UBAH WATAK","face",true));
 }
}
function field(label,key,opts){
 const value=profile[key];
 return '<label class="on-field"><span class="on-label">'+label+'</span><select class="on-select" data-field="'+key+'">'+opts.map(o=>{let parts=o.split("|");let v=parts[1]||parts[0];let t=parts[0];return '<option value="'+v+'" '+(String(value)===v?'selected':'')+'>'+t+'</option>'}).join("")+'</select></label>';
}
function loadSave(){try{return !!localStorage.getItem(SAVE_KEY)}catch(e){return false}}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(profile))}catch(e){}}
function enterGame(){
 save();document.getElementById("player-name").textContent=profile.name;root.hidden=true;document.body.classList.add("game-started");
}
content.addEventListener("input",e=>{if(e.target.id==="player-name-input"){profile.name=e.target.value;const b=content.querySelector('[data-next="gender"]');if(b)b.disabled=!profile.name.trim()}});
content.addEventListener("change",e=>{const k=e.target.dataset.field;if(k){profile[k]=e.target.value;if(k==="skin"||k==="hairColor")render()}});
content.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.gender){profile.gender=b.dataset.gender;render();return}
 if(b.dataset.heritage){profile.heritage=b.dataset.heritage;render();return}
 if(b.dataset.next){
  if(b.dataset.next==="continue"){try{const saved=JSON.parse(localStorage.getItem(SAVE_KEY));if(saved){profile={...defaultProfile,...saved};enterGame();return}}catch(e){}}
  if(b.dataset.next==="enter"){enterGame();return}
  if(b.dataset.next==="gender"){const input=document.getElementById("player-name-input");if(input)profile.name=input.value.trim()}
  step=b.dataset.next;render();
 }
});
render();
})();
