(()=>{"use strict";
const KEY="magika.businesses.v1";
const businesses=[
{id:"runcit",name:"Kedai Runcit",place:"Pekan Seri Purnama",price:2500,icon:"🏪",desc:"Menjual barang keperluan harian, makanan dan benih."},
{id:"roti",name:"Kedai Roti",place:"Pekan Seri Purnama",price:3200,icon:"🥖",desc:"Menghasilkan dan menjual roti serta kuih."},
{id:"warung",name:"Warung Seri Purnama",place:"Pekan Seri Purnama",price:4000,icon:"🍲",desc:"Menyediakan hidangan dan minuman tempatan."},
{id:"butik",name:"Butik Purnama",place:"Pekan Seri Purnama",price:4800,icon:"🧵",desc:"Menjual pakaian, kain dan hasil jahitan."},
{id:"bunga",name:"Kedai Bunga",place:"Pekan Seri Purnama",price:2800,icon:"🌷",desc:"Menjual bunga segar dan gubahan."},
{id:"besi",name:"Bengkel Tukang Besi",place:"Pekan Seri Purnama",price:5500,icon:"⚒️",desc:"Menghasilkan dan membaiki perkakas serta peralatan."},
{id:"perabot",name:"Kedai Perabot",place:"Pekan Seri Purnama",price:6000,icon:"🪑",desc:"Menjual perabot dan kelengkapan rumah."},
{id:"alchemy",name:"Kedai Alchemy",place:"Pekan Seri Purnama",price:7500,icon:"⚗️",desc:"Menjual ramuan, bahan alchemy dan barangan ajaib."},
{id:"am",name:"Kedai Barangan Am",place:"Pekan Seri Purnama",price:3500,icon:"🧺",desc:"Menjual pelbagai barangan untuk pengembara."}
];
let owned=[];try{const x=JSON.parse(localStorage.getItem(KEY)||"[]");if(Array.isArray(x))owned=x.filter(id=>businesses.some(b=>b.id===id))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(owned))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function open(){const modal=document.getElementById("modal"),title=document.getElementById("modal-title"),content=document.getElementById("modal-content");if(!modal||!title||!content)return;title.textContent="Perniagaan";render();modal.classList.remove("hidden")}
function render(){const content=document.getElementById("modal-content");if(!content)return;const balance=window.MagikaWallet?.get?.()??0;content.innerHTML='<div class="business-intro"><p>Miliki premis perniagaan dengan membayar harga pembelian menggunakan Syiling. Setiap premis hanya boleh dibeli sekali.</p><div class="business-summary"><span>Premis dimiliki</span><strong>'+owned.length+' / '+businesses.length+'</strong><span>Baki Syiling</span><strong>'+balance.toLocaleString("en-US")+' S</strong></div></div><div class="business-list">'+businesses.map(b=>{const has=owned.includes(b.id),can=balance>=b.price;return '<article class="business-card '+(has?"is-owned":"")+'"><div class="business-icon">'+b.icon+'</div><div class="business-info"><h3>'+esc(b.name)+'</h3><small>📍 '+esc(b.place)+'</small><p>'+esc(b.desc)+'</p><strong class="business-price">'+b.price.toLocaleString("en-US")+' S</strong></div><button class="business-buy" data-buy-business="'+b.id+'" '+(has||!can?"disabled":"")+'>'+(has?"Dimiliki":can?"Beli premis":"Syiling tidak mencukupi")+'</button></article>'}).join("")+'</div>';
content.querySelectorAll("[data-buy-business]").forEach(btn=>btn.addEventListener("click",()=>buy(btn.dataset.buyBusiness)))}
function buy(id){const b=businesses.find(x=>x.id===id);if(!b||owned.includes(id)||!window.MagikaWallet)return;if(!window.MagikaWallet.spend(b.price,"Pembelian premis: "+b.name))return;owned.push(id);save();render()}
window.MagikaBusiness={open,getOwned:()=>owned.map(id=>businesses.find(b=>b.id===id)),getAvailable:()=>businesses.filter(b=>!owned.includes(b.id))};
const button=document.querySelector('[data-panel="Perniagaan"]');button?.addEventListener("click",e=>{e.preventDefault();e.stopImmediatePropagation();open()},true);
})();