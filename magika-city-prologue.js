(()=> {
 const KEY="magika.city.prologue.seen.v1";
 let busy=false,step=0;
 const scenes=[
  {kicker:"PERMULAAN BAB BAHARU",title:"Seruan dari Kota",text:"Surat berlakri diraja itu masih tersimpan kemas. Setelah menempuh hari-hari di Pekan Seri Purnama, tibalah masanya menyahut panggilan dari ibu kota—Kota Seri Mahkota, tempat takhta dan rahsia lama bersemayam.",voice:"Pencerita"},
  {kicker:"MENYUSURI SUNGAI MAHKOTA",title:"Di Ambang Gerbang",text:"Perjalanan membawamu menyusuri Sungai Mahkota. Di kejauhan, kubah istana berkilau disimbah cahaya. Namun di sebalik kemegahan kota, khabar tentang keresahan rakyat dan urusan yang belum selesai mula kedengaran.",voice:"Pencerita"},
  {kicker:"SANG PENDEKAR",title:"Pertemuan dengan Hang Tuah",text:"Seorang pendekar berbusana hulubalang menyambutmu di gerbang. “Selamat datang ke Kota Seri Mahkota. Beta Hang Tuah. Di kota ini, keberanian sahaja belum memadai; kebijaksanaan dan budi bahasa juga menjadi bekal seorang pengembara.”",voice:"Hang Tuah"},
  {kicker:"BALairung SERI",title:"Menghadap Pemerintah",text:"Di Istana Kencana, Sultan Arman Shah dan Sultanah Seri Melur menerima kedatanganmu. “Surat jemputan itu bukan sekadar tanda penghormatan,” titah Sultan. “Kami berharap khidmatmu dapat membawa manfaat kepada rakyat dan negeri.”",voice:"Sultan Arman Shah"},
  {kicker:"TAKDIR TUJUH KERAJAAN",title:"Kota Menyimpan Kisah",text:"Hang Tuah memperkenalkan beberapa urusan yang menanti: membantu penduduk kota, menyelami kisah dua saudari—Bawang Putih dan Bawang Merah—serta menyingkap rahsia Gunung Ledang. Jauh di puncak berkabus, Puteri Gunung Ledang seakan menanti insan yang berani mencari jawapan.",voice:"Pencerita"}
 ];
 function ensure(){if(document.getElementById("magika-city-overlay"))return;const el=document.createElement("div");el.id="magika-city-overlay";el.className="magika-city-overlay hidden";el.innerHTML='<div class="mco-stars" aria-hidden="true">✧　✦　⋆　✧</div><div class="mco-frame"><div class="mco-mark">✥</div><div class="mco-kicker" id="mco-kicker"></div><h1 id="mco-title"></h1><div class="mco-rule">✦ ───────── ✦</div><p id="mco-text"></p><div class="mco-speaker" id="mco-speaker"></div><div class="mco-footer"><span id="mco-count"></span><button id="mco-next">Seterusnya</button></div></div>';document.body.appendChild(el);el.querySelector("#mco-next").addEventListener("click",next)}
 function show(){if(localStorage.getItem(KEY)==="1")return;ensure();step=0;render();document.getElementById("magika-city-overlay").classList.remove("hidden")}
 function render(){const s=scenes[step];document.getElementById("mco-kicker").textContent=s.kicker;document.getElementById("mco-title").textContent=s.title;document.getElementById("mco-text").textContent=s.text;document.getElementById("mco-speaker").textContent="— "+s.voice+" —";document.getElementById("mco-count").textContent=(step+1)+" / "+scenes.length;document.getElementById("mco-next").textContent=step===scenes.length-1?"Mulakan Pengembaraan":"Seterusnya"}
 function next(){if(step<scenes.length-1){step++;render();return}localStorage.setItem(KEY,"1");document.getElementById("magika-city-overlay").classList.add("hidden");window.MagikaHangTuahStory?.onCityEntered?.()}
 function transition(onArrive){if(busy)return;busy=true;ensure();const el=document.getElementById("magika-city-overlay");el.className="magika-city-overlay mco-loading";el.innerHTML='<div class="mco-load-inner"><div class="mco-sigil">✥</div><div class="mco-load-kicker">MENYUSURI TAKDIR</div><h2>Menuju Kota Seri Mahkota</h2><p>“Tatkala kabus tersingkap, gerbang takdir pun terbuka.”</p><div class="mco-progress"><i></i></div><small>Angin membawa khabar dari negeri berdaulat…</small></div>';setTimeout(()=>{onArrive();el.remove();busy=false;show();if(localStorage.getItem(KEY)==="1")window.MagikaHangTuahStory?.onCityEntered?.()},1900)}

 // Kota Seri Mahkota: branching conversations and linked main-story mysteries.
 const STORY_KEY="magika.city.story.v1";
 const story={step:0,clues:[],choices:{},done:{},xp:0};
 try{Object.assign(story,JSON.parse(localStorage.getItem(STORY_KEY)||"{}"))}catch(e){}
 const chapters=[
  {id:"meet-hang",title:"Bertemu Laksamana",place:"Rumah Hang Tuah",npc:"Hang Tuah",line:"Selamat datang ke Kota Seri Mahkota. Beta telah dimaklumkan tentang kedatanganmu. Namun, ada sesuatu yang meresahkan istana sejak kebelakangan ini.",choices:[
   ["ask","Apakah yang sedang berlaku di kota ini?","Hang Tuah memandang ke arah istana. “Ada khabar tentang sebuah manuskrip lama yang telah hilang.”","clue"],
   ["palace","Mengapakah beta dipanggil menghadap Sultan?","“Ada urusan diraja yang memerlukan pandangan orang luar. Namun, dengarlah titah baginda sendiri.”","court"],
   ["history","Adakah kota ini menyimpan rahsia lama?","“Setiap batu di kota ini menyimpan kisah. Ada kisah yang sengaja dibiarkan terkubur.”","history"]
  ],xp:25,next:"audience"},
  {id:"audience",title:"Menghadap Sultan",place:"Istana Kencana",npc:"Sultan Arman Shah",line:"Surat jemputan itu bukan sekadar tanda penghormatan. Sebuah manuskrip warisan telah hilang dari simpanan istana. Tanpa manuskrip itu, sebahagian sejarah tujuh kerajaan mungkin lenyap.",choices:[
   ["promise","Patik akan membantu mencari manuskrip itu.","“Beta menghargai kesungguhanmu. Temuilah Sultanah; baginda mengetahui sejarah simpanan diraja.”","trust"],
   ["details","Bilakah manuskrip itu kali terakhir dilihat?","“Pada malam ketika cahaya aneh kelihatan dari arah utara.”","timeline"],
   ["caution","Mengapa perkara ini dirahsiakan?","“Ada perkara yang jika tersebar sebelum waktunya, boleh menggoncang ketenteraman negeri.”","secret"]
  ],xp:35,next:"sultanah"},
  {id:"sultanah",title:"Ingatan Sultanah",place:"Istana Kencana",npc:"Sultanah Seri Melur",line:"Manuskrip itu bukan sekadar catatan. Ia menyebut tujuh kerajaan dan suatu ikrar yang pernah mengikat ketujuh-tujuh wilayah.",choices:[
   ["market","Patik akan mencari khabar di pasar.","“Para pedagang mendengar lebih banyak daripada yang mereka sedari. Pergilah ke pasar.”","market"],
   ["alchemy","Mungkin ada kesan ilmu atau ramuan?","“Ahli alchemy pernah mengkaji dakwat manuskrip itu. Dapatkan pandangannya.”","alchemy"],
   ["sisters","Adakah penduduk lain mengetahui kisah ini?","“Dua saudari di hujung kota pernah menemui sesuatu yang ganjil.”","sisters"]
  ],xp:30,next:"market"},
  {id:"market",title:"Khabar di Pasar",place:"Pasar Seri Mahkota",npc:"Pedagang Pasar",line:"“Hamba ada melihat seorang pembawa bungkusan menuju ke makmal alchemy. Bungkusan itu berbau bunga hutan, tetapi bercahaya seperti bara.”",choices:[
   ["alchemy","Patik akan menjejaki bungkusan itu ke makmal.","“Carilah ahli alchemy. Barangkali dia mengenali baunya.”","alchemy"],
   ["sisters","Adakah sesiapa melihat bungkusan itu selepasnya?","“Dua saudari berhampiran taman ada menyebut tentang cahaya yang sama.”","sisters"],
   ["hang","Patik mahu mendapatkan nasihat Hang Tuah dahulu.","“Laksamana itu arif tentang kisah lama kota.”","hang"]
  ],xp:30,next:"alchemy"},
  {id:"alchemy",title:"Dakwat yang Berbisik",place:"Makmal Alchemy",npc:"Ahli Alchemy",line:"“Ini bukan dakwat biasa. Ia dicampur serbuk bunga dari tanah tinggi. Apabila terkena cahaya bulan, lambang tujuh kelopak akan muncul.”",choices:[
   ["mountain","Adakah bahan ini berasal dari Gunung Ledang?","“Benar. Namun, hanya mereka yang memahami kisah Puteri Gunung Ledang dapat mengenali asalnya.”","mountain"],
   ["sisters","Siapakah yang membawa bahan ini ke kota?","“Hamba tidak pasti. Tetapi dua saudari pernah menyerahkan sampel yang serupa.”","sisters"],
   ["record","Bolehkah patik menyimpan catatan tentang bahan ini?","“Ambillah salinan catatan ini. Ia mungkin berguna kelak.”","record"]
  ],xp:40,next:"sisters"},
  {id:"sisters",title:"Dua Saudari",place:"Rumah Bawang Putih & Bawang Merah",npc:"Bawang Putih & Bawang Merah",line:"Bawang Putih: “Kami menemui sekeping helaian lama berhampiran taman.” Bawang Merah: “Tetapi lambang pada helaian itu berubah apabila terkena cahaya malam.”",choices:[
   ["truth","Serahkan helaian itu kepada patik untuk disiasat.","“Bawalah dengan cermat. Kami percaya helaian ini milik istana.”","page"],
   ["story","Ceritakan bagaimana kalian menemuinya.","“Kami terdengar nyanyian dari arah gunung sebelum menemui helaian itu.”","song"],
   ["protect","Jangan bimbang, patik akan pastikan kalian selamat.","“Terima kasih. Kami akan mengingati budi baikmu.”","kind"]
  ],xp:45,next:"hang-return"},
  {id:"hang-return",title:"Petunjuk Laksamana",place:"Rumah Hang Tuah",npc:"Hang Tuah",line:"Hang Tuah meneliti helaian itu. “Lambang ini pernah disebut dalam hikayat lama. Jawapannya mungkin tersimpan di Gunung Ledang.”",choices:[
   ["go","Patik bersedia menuju ke Gunung Ledang.","“Pergilah dengan hati yang teguh. Jangan mudah mempercayai segala yang terlihat.”","ready"],
   ["ask","Apakah yang patik perlu waspada?","“Tidak semua suara yang memanggil dari gunung datang daripada insan.”","warning"],
   ["pause","Patik mahu mengumpulkan bekalan dahulu.","“Itu keputusan yang bijaksana. Kembalilah apabila bersedia.”","prepare"]
  ],xp:35,next:"mountain"},
  {id:"mountain",title:"Seruan dari Gunung Ledang",place:"Gunung Ledang",npc:"Pencerita",line:"Kabut terbelah di hadapanmu. Di antara pepohon, kedengaran suara yang menyebut nama tujuh kerajaan. Sebuah cahaya keemasan muncul, lalu membentuk lambang tujuh kelopak.",choices:[
   ["approach","Patik datang untuk mencari kebenaran.","“Maka dengarlah, wahai pengembara. Ikrar lama belum terlerai…”","ending"],
   ["wait","Patik akan menunggu sehingga suara itu menjelma.","“Kesabaran juga suatu keberanian.”","ending"],
   ["retreat","Patik akan kembali setelah lebih bersedia.","“Takdir tidak pernah tergesa-gesa.”","ending"]
  ],xp:100,next:"complete"}
 ];
 function saveStory(){try{localStorage.setItem(STORY_KEY,JSON.stringify(story))}catch(e){}}
 function current(){return chapters[Math.min(story.step,chapters.length-1)]}
 function ensureStoryUI(){if(document.getElementById("magika-story-dialog"))return;const el=document.createElement("div");el.id="magika-story-dialog";el.className="magika-story-dialog hidden";el.innerHTML='<div class="msd-panel"><div class="msd-kicker">KOTA SERI MAHKOTA · HIKAYAT TUJUH KERAJAAN</div><div class="msd-speaker" id="msd-speaker"></div><h2 id="msd-title"></h2><p id="msd-line"></p><div class="msd-choices" id="msd-choices"></div><div class="msd-foot"><span id="msd-progress"></span><button id="msd-close" type="button">Tutup</button></div></div>';document.body.appendChild(el);el.querySelector("#msd-close").onclick=()=>el.classList.add("hidden")}
 function openStory(ch){ensureStoryUI();const el=document.getElementById("magika-story-dialog"),s=ch||current();document.getElementById("msd-speaker").textContent=s.npc;document.getElementById("msd-title").textContent=s.title;document.getElementById("msd-line").textContent=s.line;const choices=document.getElementById("msd-choices");choices.innerHTML="";s.choices.forEach(([id,label,response,clue])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=()=>choose(s,id,response,clue);choices.appendChild(b)});document.getElementById("msd-progress").textContent="Misi utama · "+Math.min(story.step+1,chapters.length)+" / "+chapters.length;el.classList.remove("hidden")}
 function choose(s,id,response,clue){story.choices[s.id]=id;if(clue&&!story.clues.includes(clue))story.clues.push(clue);saveStory();const line=document.getElementById("msd-line"),choices=document.getElementById("msd-choices");line.textContent=response;choices.innerHTML="";const b=document.createElement("button");b.className="msd-continue";b.textContent="Teruskan";b.onclick=()=>{if(s.id===current().id&&!story.done[s.id]){story.done[s.id]=true;const gained=s.xp||0;story.xp+=gained;window.MagikaXP?.award?.(gained,"Misi Kota Seri Mahkota · "+s.title);saveStory();}if(s.id==="mountain"){story.step=chapters.length;saveStory();line.textContent="Lambang itu lenyap ke dalam kabus. Namun, satu suara berbisik: “Tujuh kerajaan, tujuh asal… dan satu rahsia yang belum terungkap.” Pengembaraanmu baru sahaja bermula.";choices.innerHTML="";const done=document.createElement("button");done.textContent="Tamatkan bab ini";done.onclick=()=>document.getElementById("magika-story-dialog").classList.add("hidden");choices.appendChild(done);document.getElementById("msd-progress").textContent="BAB PERTAMA SELESAI";return;}const next=chapters.find(x=>x.id===s.next);if(next&&story.step<chapters.length-1)story.step=Math.max(story.step,chapters.indexOf(next));saveStory();document.getElementById("magika-story-dialog").classList.add("hidden");};choices.appendChild(b)}
 function interact(place){const city=localStorage.getItem("magika.world-map.v1")==="seri-mahkota";if(!city)return false;const s=current();if(story.step>=chapters.length){openStory({title:"Hikayat Tujuh Kerajaan",npc:"Pencerita",line:"Kabus Gunung Ledang masih menyimpan rahsia yang belum terungkai.",choices:[["again","Renungkan petunjuk yang telah ditemui.","Kisah ini masih belum berakhir.","remember"]]});return true;}if(place===s.place||place===s.npc||place==="Istana Kencana"&&s.place==="Istana Kencana"){openStory(s);return true;}const known=chapters.find(x=>x.place===place||x.npc===place);if(known){openStory({title:"Perbualan · "+known.title,npc:known.npc,line:"“Khabar tentang perkara ini telah sampai ke telinga kami. Namun, eloklah kau menyelesaikan urusan yang sedang menantimu dahulu.”",choices:[["return","Baiklah, patik akan kembali.","“Semoga langkahmu dipermudah.”","courtesy"]]});return true;}return false}
 window.MagikaCityStory={interact,getState:()=>JSON.parse(JSON.stringify(story)),open:()=>openStory(current())};

 window.MagikaCityPrologue={transition,show,hasSeen:()=>localStorage.getItem(KEY)==="1"};
})();