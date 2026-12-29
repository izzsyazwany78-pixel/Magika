(()=> {
  const SAVE_KEY = "magika.inventory.v1";
  const categories = [
    ["Semua","all"],["Bahan","materials"],["Pertanian","farming"],["Ikan","fish"],
    ["Makanan","food"],["Peralatan","tools"],["Misi","quest"],["Lain-lain","misc"]
  ];
  const rarityNames = {
    common:"Biasa", uncommon:"Tidak Lazim", rare:"Langka",
    epic:"Epik", legendary:"Legenda", mythical:"Mitos"
  };
  const catalog = {
    padi:{name:"Padi",category:"farming",rarity:"common",icon:"🌾",description:"Hasil tanaman padi dari sawah Pekan Seri Purnama."},
    beras:{name:"Beras",category:"farming",rarity:"common",icon:"🍚",description:"Padi yang telah dibersihkan dan diproses di Kilang Beras Seri Purnama."},
    benih_padi:{name:"Benih Padi",category:"farming",rarity:"common",icon:"🌱",description:"Benih pilihan untuk ditanam di petak sawah."},
    kayu:{name:"Kayu",category:"materials",rarity:"common",icon:"🪵",description:"Bahan asas untuk membina dan menghasilkan pelbagai barangan."},
    cempaka:{name:"Bunga Cempaka",category:"materials",rarity:"uncommon",icon:"🌼",description:"Bunga harum yang tumbuh di sekitar pekan. Digunakan dalam ramuan dan hasil kraftangan."},
    keli:{name:"Ikan Keli",category:"fish",rarity:"common",icon:"🐟",description:"Ikan air tawar yang diperoleh daripada sungai dan jeti."},
    haruan:{name:"Ikan Haruan",category:"fish",rarity:"common",icon:"🐠",description:"Ikan sungai yang tangkas dan sering bersembunyi di celah tumbuhan air."},
    sepat:{name:"Ikan Sepat",category:"fish",rarity:"uncommon",icon:"🐡",description:"Ikan kecil air tawar yang berenang di kawasan berarus perlahan."},
    tengas:{name:"Ikan tengas",category:"fish",rarity:"rare",icon:"🐟",description:"Ikan sungai yang jarang ditemui di kawasan air jernih."},
    kelah:{name:"Ikan Kelah",category:"fish",rarity:"epic",icon:"🐟",description:"Ikan sungai yang istimewa dan amat sukar dipancing."},
    bijih:{name:"Bijih Besi",category:"materials",rarity:"uncommon",icon:"⛏️",description:"Ketulan bijih yang boleh dileburkan menjadi bahan pertukangan."},
    batu:{name:"Batu Sungai",category:"materials",rarity:"common",icon:"🪨",description:"Batu sungai yang boleh digunakan untuk menghasilkan perkakas asas."},
    papan_kayu:{name:"Papan Kayu",category:"materials",rarity:"common",icon:"🪚",description:"Kayu yang telah dipotong dan diratakan untuk kerja pertukangan."},
    tali_serat:{name:"Tali Serat",category:"materials",rarity:"uncommon",icon:"🪢",description:"Tali yang dianyam daripada serat tumbuhan."},
    ubat_herba:{name:"Ubat Herba",category:"food",rarity:"uncommon",icon:"🧪",description:"Ramuan ringkas daripada herba dan bunga cempaka."},
    nasi_lemak:{name:"Nasi Lemak",category:"food",rarity:"common",icon:"",description:"Makanan mengenyangkan dengan santan dan daun pandan."},
    nasi_ulam:{name:"Nasi Ulam",category:"food",rarity:"common",icon:"",description:"Nasi bersama ulam-ulaman dan rempah kampung."},
    nasi_dagang:{name:"Nasi Dagang",category:"food",rarity:"common",icon:"",description:"Hidangan nasi berlemak dengan gulai ikan."},
    lemang:{name:"Lemang",category:"food",rarity:"common",icon:"",description:"Pulut yang dimasak di dalam buluh."},
    pulut_panggang:{name:"Pulut Panggang",category:"food",rarity:"common",icon:"",description:"Pulut berinti yang dibalut daun pisang."},
    kuih_seri_muka:{name:"Kuih Seri Muka",category:"food",rarity:"common",icon:"",description:"Kuih pulut bersalut kastard pandan."},
    bubur_lambuk:{name:"Bubur Lambuk",category:"food",rarity:"common",icon:"",description:"Bubur berempah yang lembut dan menyelerakan."},
    air_nira:{name:"Air Nira",category:"food",rarity:"common",icon:"",description:"Minuman manis daripada mayang kelapa."},
    air_sirap_selaseh:{name:"Air Sirap Selasih",category:"food",rarity:"common",icon:"",description:"Minuman sirap dengan biji selasih."},
    air_pegaga:{name:"Air Pegaga",category:"food",rarity:"common",icon:"",description:"Minuman herba yang menyegarkan."},
    ramuan_tenaga:{name:"Ramuan Tenaga",category:"misc",rarity:"uncommon",icon:"🧪",description:"Ramuan untuk memulihkan tenaga pengembara."},
    tonik_kesihatan:{name:"Tonik Kesihatan",category:"misc",rarity:"rare",icon:"⚗️",description:"Tonik yang memulihkan sebahagian besar HP."},
    air_penguat:{name:"Air Penguat",category:"misc",rarity:"rare",icon:"🧴",description:"Minuman ramuan untuk mengembalikan tenaga."},
    ramuan_adiwira:{name:"Ramuan Adiwira",category:"misc",rarity:"epic",icon:"⚗️",description:"Ramuan mujarab yang memulihkan HP sepenuhnya."},
    joran_asas:{name:"Joran Asas",category:"tools",rarity:"common",icon:"🎣",description:"Joran ringkas untuk membantu aktiviti memancing."},
    tukul_batu:{name:"Tukul Batu",category:"tools",rarity:"common",icon:"🔨",description:"Perkakas asas untuk kerja membentuk dan membaiki."},
    herba:{name:"Herba Hutan",category:"materials",rarity:"common",icon:"🌿",description:"Daun dan tumbuhan ubatan yang tumbuh liar di kawasan rimba."},
    cendawan_liar:{name:"Cendawan Liar",category:"materials",rarity:"common",icon:"🍄",description:"Cendawan hutan untuk kegunaan alchemy."},
    cendawan_bercahaya:{name:"Cendawan Bercahaya",category:"materials",rarity:"rare",icon:"🍄",description:"Cendawan langka untuk alchemy."},
    arnab_liar:{name:"Arnab Liar",category:"misc",rarity:"common",icon:"🐇",description:"Haiwan buruan yang boleh dijual di pasar."},
    burung_hutan:{name:"Burung Hutan",category:"misc",rarity:"common",icon:"🐦",description:"Burung liar yang ditangkap ketika memburu."},
    ayam_hutan:{name:"Ayam Hutan",category:"misc",rarity:"uncommon",icon:"🐓",description:"Buruan yang lebih sukar ditemui."},
    kijang:{name:"Kijang",category:"misc",rarity:"rare",icon:"🦌",description:"Haiwan hutan yang jarang diperoleh."},
    rusa:{name:"Rusa",category:"misc",rarity:"epic",icon:"🦌",description:"Buruan besar yang amat sukar ditemui."},
    rusa_putih:{name:"Rusa Putih",category:"misc",rarity:"legendary",icon:"✨",description:"Buruan legenda yang sangat jarang ditemui."},
    batu:{name:"Batu Sungai",category:"materials",rarity:"common",icon:"🪨",description:"Batu sungai yang sesuai dijadikan bahan asas pertukangan."}
  };
  const starter = [
    {id:"padi",qty:24},{id:"benih_padi",qty:8},{id:"kayu",qty:30},{id:"cempaka",qty:12},
    {id:"keli",qty:8},{id:"bijih",qty:10}
  ];
  let inventory = load();
  let activeCategory = "all";
  let searchTerm = "";
  let selectedIndex = null;

  function load(){
    try{
      const raw = localStorage.getItem(SAVE_KEY);
      if(!raw){localStorage.setItem("magika.farming.seed.grant.v1","1");return starter.map(x=>({...x}));}
      const parsed = JSON.parse(raw);
      if(!Array.isArray(parsed)){localStorage.setItem("magika.farming.seed.grant.v1","1");return starter.map(x=>({...x}));}
      const items=parsed.filter(x=>catalog[x.id] && Number.isFinite(x.qty) && x.qty>0);
      // One-time seed grant for existing saves so the first farming system is playable.
      if(!localStorage.getItem("magika.farming.seed.grant.v1")){
        const seed=items.find(x=>x.id==="benih_padi");
        if(seed)seed.qty+=8;else items.push({id:"benih_padi",qty:8});
        localStorage.setItem("magika.farming.seed.grant.v1","1");
        try{localStorage.setItem(SAVE_KEY,JSON.stringify(items));}catch(e){}
      }
      return items;
    }catch(e){ return starter.map(x=>({...x})); }
  }
  function save(){ try{localStorage.setItem(SAVE_KEY,JSON.stringify(inventory));}catch(e){} }
  function esc(value){
    return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function itemFor(id){return catalog[id];}
  function countAll(){return inventory.reduce((n,x)=>n+x.qty,0);}
  function stackCount(){return inventory.length;}
  function openBag(){
    selectedIndex = null;
    activeCategory = "all";
    searchTerm = "";
    render();
    document.getElementById("modal-title").textContent = "Beg Simpanan";
    document.getElementById("modal").classList.remove("hidden");
  }
  function filtered(){
    return inventory.filter(stack=>{
      const item=itemFor(stack.id);
      const matchesCategory=activeCategory==="all" || item.category===activeCategory;
      const matchesSearch=(item.name+" "+item.description).toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a,b)=>itemFor(a.id).name.localeCompare(itemFor(b.id).name,"ms"));
  }
  function render(){
    const host=document.getElementById("modal-content");
    if(!host)return;
    const visible=filtered();
    const selected=selectedIndex!==null?inventory[selectedIndex]:null;
    const item=selected?itemFor(selected.id):null;
    host.innerHTML=`
      <section class="inventory-ui" aria-label="Beg Simpanan">
        <header class="inv-summary">
          <div class="inv-summary-mark">✧</div>
          <div class="inv-summary-copy"><strong>Bekalan Pengembara</strong><span>Segala milikmu tersimpan di sini.</span></div>
          <div class="inv-total"><b>${countAll()}</b><small>BARANG</small></div>
        </header>
        <div class="inv-tools">
          <label class="inv-search"><span aria-hidden="true">⌕</span><input id="inv-search-input" type="search" placeholder="Cari barangan..." value="${esc(searchTerm)}" autocomplete="off"></label>
          <span class="inv-capacity">✦ ${stackCount()} jenis · Tiada had ruang</span>
        </div>
        <nav class="inv-categories" aria-label="Kategori barangan">
          ${categories.map(([label,key])=>`<button type="button" class="inv-category ${activeCategory===key?"active":""}" data-category="${key}">${label}</button>`).join("")}
        </nav>
        <div class="inv-grid-wrap">
          ${visible.length?'<div class="inv-grid">'+visible.map(stack=>{
            const data=itemFor(stack.id);
            return `<button type="button" class="inv-slot rarity-${data.rarity} ${selectedIndex===inventory.indexOf(stack)?"chosen":""}" data-stack-index="${inventory.indexOf(stack)}" aria-label="${esc(data.name)}, jumlah ${stack.qty}">
              <span class="inv-rarity-dot"></span><span class="inv-item-icon">${data.icon}</span>
              <span class="inv-item-name">${esc(data.name)}</span><span class="inv-item-qty">×${stack.qty}</span>
            </button>`;
          }).join("")+'</div>':'<div class="inv-empty"><span>❧</span><strong>Tiada barangan ditemui</strong><small>Cuba kategori atau kata carian yang lain.</small></div>'}
        </div>
        ${item?detailMarkup(item,selected):'<div class="inv-prompt"><span>✦</span> Pilih sesuatu barangan untuk melihat keterangannya.</div>'}
        <footer class="inv-legend">
          <span><i class="rarity-swatch common"></i>Biasa</span><span><i class="rarity-swatch uncommon"></i>Tidak Lazim</span><span><i class="rarity-swatch rare"></i>Langka</span><span><i class="rarity-swatch epic"></i>Epik</span><span><i class="rarity-swatch legendary"></i>Legenda</span><span><i class="rarity-swatch mythical"></i>Mitos</span>
        </footer>
      </section>`;
    const input=document.getElementById("inv-search-input");
    input?.addEventListener("input",e=>{searchTerm=e.target.value;const pos=e.target.selectionStart;render();const next=document.getElementById("inv-search-input");next?.focus();next?.setSelectionRange(pos,pos);});
    host.querySelectorAll("[data-category]").forEach(btn=>btn.addEventListener("click",()=>{activeCategory=btn.dataset.category;selectedIndex=null;render()}));
    host.querySelectorAll("[data-stack-index]").forEach(btn=>btn.addEventListener("click",()=>{selectedIndex=Number(btn.dataset.stackIndex);render()}));
    host.querySelectorAll("[data-inv-action]").forEach(btn=>btn.addEventListener("click",()=>act(btn.dataset.invAction)));
  }
  function detailMarkup(item,stack){
    return `<aside class="inv-detail">
      <div class="inv-detail-art rarity-${item.rarity} ${item.icon?"has-icon":"name-only"}">${item.icon?`<span>${item.icon}</span>`:`<strong>${esc(item.name)}</strong>`}</div>
      <div class="inv-detail-copy"><div class="inv-detail-top"><strong>${esc(item.name)}</strong><span class="inv-rarity-label rarity-text-${item.rarity}">${rarityNames[item.rarity]}</span></div>
        <p>${esc(item.description)}</p><small>Jumlah dimiliki: <b>×${stack.qty}</b></small>
        <div class="inv-actions">${["ubat_herba","ramuan_tenaga","tonik_kesihatan","air_penguat","ramuan_adiwira","nasi_lemak","nasi_ulam","nasi_dagang","lemang","pulut_panggang","kuih_seri_muka","bubur_lambuk","air_nira","air_sirap_selaseh","air_pegaga"].includes(stack.id)?'<button type="button" data-inv-action="use">Gunakan</button>':""}<button type="button" data-inv-action="split" ${stack.qty<2?"disabled":""}>Asingkan</button><button type="button" class="danger" data-inv-action="drop">Buang 1</button></div>
      </div>
    </aside>`;
  }
  function act(action){
    const stack=selectedIndex!==null?inventory[selectedIndex]:null;
    if(!stack)return;
    if(action==="use"){const result=window.MagikaHealth?.consume?.(stack.id);if(result?.ok){save();render();return;}alert(result?.message||"Barangan ini tidak boleh digunakan sekarang.");return;}
    if(action==="drop"){
      if(!confirm("Buang satu "+itemFor(stack.id).name+" daripada beg?"))return;
      stack.qty-=1;
      if(stack.qty<=0){inventory.splice(selectedIndex,1);selectedIndex=null;}
    }else if(action==="split"){
      const amount=Number(prompt("Berapa banyak hendak diasingkan? (1 hingga "+(stack.qty-1)+")","1"));
      if(!Number.isInteger(amount)||amount<1||amount>=stack.qty)return;
      // A split creates a second stack of the same item, preserving the total quantity.
      inventory.push({id:stack.id,qty:amount});
      stack.qty-=amount;
    }
    save();render();
  }
  const originalOpenPanel=window.openPanel;
  window.openPanel=function(title,desc){
    if(title==="Beg Simpanan" || title==="Beg"){openBag();return;}
    if(typeof originalOpenPanel==="function")return originalOpenPanel(title,desc);
  };
  window.MagikaInventory={open:openBag,getItems:()=>inventory.map(x=>({...x})),add:(id,qty=1)=>{
    if(!catalog[id]||!Number.isInteger(qty)||qty<1)return false;
    const existing=inventory.find(x=>x.id===id);
    if(existing)existing.qty+=qty;else inventory.push({id,qty});
    save();return true;
  },registerItem:(id,data)=>{if(!id||!data||!data.name||!data.category||!data.rarity||!data.icon)return false;catalog[id]={...data};return true;},has:(id,qty=1)=>{const s=inventory.find(x=>x.id===id);return !!s&&s.qty>=qty;},remove:(id,qty=1)=>{
    const stack=inventory.find(x=>x.id===id);
    if(!stack||!Number.isInteger(qty)||qty<1||stack.qty<qty)return false;
    stack.qty-=qty;if(!stack.qty)inventory=inventory.filter(x=>x.id!==id);
    save();return true;
  }};
})();