(()=>{"use strict";
const KEY="magika.businesses.v1",STOCK_KEY="magika.business.stock.v1";
const businesses=[
{id:"runcit",name:"Kedai Runcit",place:"Pekan Seri Purnama",price:2500,icon:"🏪",desc:"Menjual barang keperluan harian, makanan dan benih.",items:["beras","benih_padi","herba","kayu","padi"]},
{id:"roti",name:"Kedai Roti",place:"Pekan Seri Purnama",price:3200,icon:"🥖",desc:"Menghasilkan dan menjual roti serta kuih.",items:["nasi_lemak","pulut_panggang","kuih_seri_muka","lemang","bubur_lambuk"]},
{id:"warung",name:"Warung Seri Purnama",place:"Pekan Seri Purnama",price:4000,icon:"🍲",desc:"Menyediakan hidangan dan minuman tempatan.",items:["nasi_lemak","nasi_ulam","nasi_dagang","bubur_lambuk","air_nira"]},
{id:"butik",name:"Butik Purnama",place:"Pekan Seri Purnama",price:4800,icon:"🧵",desc:"Menjual pakaian, kain dan hasil jahitan.",items:["tali_serat","kain_kapas","selendang","baju kurung","kain songket"]},
{id:"bunga",name:"Kedai Bunga",place:"Pekan Seri Purnama",price:2800,icon:"🌷",desc:"Menjual bunga segar dan gubahan.",items:["cempaka","mawar_merah","melur_putih","kenanga","orkid_hutan"]},
{id:"besi",name:"Bengkel Tukang Besi",place:"Pekan Seri Purnama",price:5500,icon:"⚒️",desc:"Menghasilkan dan membaiki perkakas serta peralatan.",items:["bijih","tukul_batu","papan_kayu","tali_serat","kayu"]},
{id:"perabot",name:"Kedai Perabot",place:"Pekan Seri Purnama",price:6000,icon:"🪑",desc:"Menjual perabot dan kelengkapan rumah.",items:["kayu","papan_kayu","tukul_batu","tali_serat","bijih"]},
{id:"alchemy",name:"Kedai Alchemy",place:"Pekan Seri Purnama",price:7500,icon:"⚗️",desc:"Menjual ramuan, bahan alchemy dan barangan ajaib.",items:["herba","cendawan_liar","cendawan_bercahaya","ubat_herba","ramuan_tenaga"]},
{id:"am",name:"Kedai Barangan Am",place:"Pekan Seri Purnama",price:3500,icon:"🧺",desc:"Menjual pelbagai barangan untuk pengembara.",items:["kayu","tali_serat","joran_asas","tukul_batu","benih_padi"]}
];
let owned=[],stock={},opened={};try{const x=JSON.parse(localStorage.getItem(KEY)||"[]");if(Array.isArray(x))owned=x.filter(id=>businesses.some(b=>b.id===id));stock=JSON.parse(localStorage.getItem(STOCK_KEY)||"{}")||{};if(!stock||typeof stock!=="object")stock={};}catch(e){owned=[];stock={};}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(owned));localStorage.setItem(STOCK_KEY,JSON.stringify(stock))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let selected=null;
function itemName(id){const x=window.MagikaInventory?.getItems?.().find(i=>i.id===id);return ({beras:"Beras",benih_padi:"Benih Padi",cempaka:"Bunga Cempaka",kain_kapas:"Kain Kapas",selendang:"Selendang",baju_kurung:"Baju Kurung",kain_songket:"Kain Songket",mawar_merah:"Mawar Merah",melur_putih:"Melur Putih",kenanga:"Bunga Kenanga",orkid_hutan:"Orkid Hutan",herba:"Herba Hutan",kayu:"Kayu",nasi_lemak:"Nasi Lemak",pulut_panggang:"Pulut Panggang",kuih_seri_muka:"Kuih Seri Muka",lemang:"Lemang",nasi_ulam:"Nasi Ulam",nasi_dagang:"Nasi Dagang",bubur_lambuk:"Bubur Lambuk",air_nira:"Air Nira",air_sirap_selaseh:"Air Sirap Selasih",air_pegaga:"Air Pegaga",tali_serat:"Tali Serat",bijih:"Bijih Besi",tukul_batu:"Tukul Batu",papan_kayu:"Papan Kayu",cendawan_liar:"Cendawan Liar",cendawan_bercahaya:"Cendawan Bercahaya",ubat_herba:"Ubat Herba",ramuan_tenaga:"Ramuan Tenaga",tonik_kesihatan:"Tonik Kesihatan",joran_asas:"Joran Asas"}[id]||id)}
function total(id){return Object.values(stock[id]||{}).reduce((a,n)=>a+(Number(n)||0),0)}
function open(){selected=null;renderList();document.getElementById("modal-title").textContent="Perniagaan";document.getElementById("modal").classList.remove("hidden")}
function renderList(){const content=document.getElementById("modal-content"),balance=window.MagikaWallet?.get?.()??0;content.innerHTML='<div class="business-intro"><p>Beli premis dengan Syiling. Selepas itu, bawa barangan daripada Beg Simpanan ke dalam stok kedai. Perniagaan hanya boleh dibuka apabila mempunyai stok.</p><div class="business-summary"><span>Premis dimiliki</span><strong>'+owned.length+' / '+businesses.length+'</strong><span>Baki Syiling</span><strong>'+balance.toLocaleString("en-US")+' S</strong></div></div><div class="business-list">'+businesses.map(b=>{const has=owned.includes(b.id);return '<article class="business-card '+(has?"is-owned":"")+'"><div class="business-icon">'+b.icon+'</div><div class="business-info"><h3>'+esc(b.name)+'</h3><small>📍 '+esc(b.place)+'</small><p>'+esc(b.desc)+'</p><strong class="business-price">'+b.price.toLocaleString("en-US")+' S</strong></div><button class="business-buy" data-business="'+b.id+'">'+(has?"Urus perniagaan":balance>=b.price?"Beli premis":"Syiling tidak mencukupi")+'</button></article>'}).join("")+'</div>';content.querySelectorAll("[data-business]").forEach(btn=>btn.onclick=()=>{const b=businesses.find(x=>x.id===btn.dataset.business);if(owned.includes(b.id)){selected=b;renderManage()}else if(window.MagikaWallet?.spend(b.price,"Pembelian premis: "+b.name)){owned.push(b.id);save();renderList()}})}

const CASH_KEY="magika.business.cash.v1";
let accounts={};try{accounts=JSON.parse(localStorage.getItem(CASH_KEY)||"{}")||{}}catch(e){accounts={}}
const prices={beras:14,benih_padi:14,cempaka:18,kain_kapas:30,selendang:42,baju_kurung:65,kain_songket:95,mawar_merah:22,melur_putih:16,kenanga:20,orkid_hutan:35,herba:24,kayu:18,nasi_lemak:22,pulut_panggang:13,kuih_seri_muka:12,lemang:18,nasi_ulam:24,nasi_dagang:30,bubur_lambuk:16,air_nira:10,air_sirap_selaseh:10,air_pegaga:12,tali_serat:26,bijih:42,tukul_batu:65,papan_kayu:34,cendawan_liar:14,cendawan_bercahaya:90,ubat_herba:45,ramuan_tenaga:65,tonik_kesihatan:120,joran_asas:85};
const wholesale={beras:6,benih_padi:5,cempaka:5,kain_kapas:12,selendang:18,baju_kurung:28,kain_songket:40,mawar_merah:7,melur_putih:5,kenanga:6,orkid_hutan:12,herba:8,kayu:6,nasi_lemak:10,pulut_panggang:5,kuih_seri_muka:4,lemang:7,nasi_ulam:10,nasi_dagang:14,bubur_lambuk:6,air_nira:3,air_sirap_selaseh:3,air_pegaga:4,tali_serat:10,bijih:18,tukul_batu:30,papan_kayu:14,cendawan_liar:4,cendawan_bercahaya:35,ubat_herba:20,ramuan_tenaga:28,tonik_kesihatan:55,joran_asas:38};
let restockQty={};
const cashSave=()=>{try{localStorage.setItem(CASH_KEY,JSON.stringify(accounts))}catch(e){}};
let customer=null,receiptMessage="",receiptGood=false;
function money(bid){return Number(accounts[bid]||0)}
function createCustomer(b){
 const available=b.items.filter(id=>(stock[b.id]?.[id]||0)>0);
 if(!available.length){customer=null;return}
 const shuffled=[...available].sort(()=>Math.random()-.5),count=Math.min(shuffled.length,1+Math.floor(Math.random()*Math.min(3,shuffled.length)));
 const cart=shuffled.slice(0,count).map(id=>({id,qty:1+Math.floor(Math.random()*Math.min(5,stock[b.id][id]))}));
 const totalPrice=cart.reduce((n,x)=>n+(prices[x.id]||10)*x.qty,0);
 const options=[10,20,50,100,200].filter(n=>n>=totalPrice);
 const paid=options.length?options[Math.floor(Math.random()*options.length)]:Math.ceil(totalPrice/50)*50;
 customer={cart,total:totalPrice,paid,change:paid-totalPrice};
 receiptMessage="";receiptGood=false;
}
function cashierMarkup(b){
 if(!customer)createCustomer(b);
 if(!customer)return '<div class="cashier-empty"><strong>Stok kedai telah habis.</strong><p>Tambah stok sebelum menerima pelanggan.</p></div>';
 return '<section class="cashier-panel"><div class="cashier-top"><span>🧾 KAUNTER BAYARAN</span><strong>'+esc(b.name)+'</strong></div><div class="cashier-left"><div class="cashier-customer"><span class="cashier-avatar">👤</span><div><strong>Pelanggan</strong><small>“Ini barang yang saya mahu beli.”</small></div></div><div class="cashier-receipt"><h4>Senarai pembelian</h4>'+customer.cart.map(x=>'<div class="cashier-line"><span>'+esc(itemName(x.id))+' × '+x.qty+'</span><b>'+((prices[x.id]||10)*x.qty)+' S</b></div>').join('')+'<div class="cashier-total"><span>JUMLAH</span><strong>'+customer.total+' S</strong></div></div></div><div class="cashier-right"><div class="cashier-payment"><div><small>Wang pelanggan beri</small><strong>'+customer.paid+' S</strong></div><div><small>Baki perlu dipulangkan</small><strong class="cashier-change">'+customer.change+' S</strong></div></div><label class="cashier-input-label" for="cashier-change-input">Masukkan baki (S)</label><input id="cashier-change-input" class="cashier-input" type="text" inputmode="none" readonly placeholder="Contoh: '+customer.change+'"><div class="cashier-keypad" id="cashier-keypad"><button type="button" data-key="1">1</button><button type="button" data-key="2">2</button><button type="button" data-key="3">3</button><button type="button" data-key="4">4</button><button type="button" data-key="5">5</button><button type="button" data-key="6">6</button><button type="button" data-key="7">7</button><button type="button" data-key="8">8</button><button type="button" data-key="9">9</button><button type="button" data-key="clear">C</button><button type="button" data-key="0">0</button><button type="button" data-key="back">⌫</button></div><button class="cashier-submit" id="cashier-submit">Sahkan bayaran</button>'+(receiptMessage?'<p class="cashier-feedback '+(receiptGood?'good':'bad')+'">'+esc(receiptMessage)+'</p>':'')+'<small class="cashier-tip">Wang diberi − jumlah = baki pelanggan.</small></div></section>';
}
function renderCashier(){
 const b=selected,content=document.getElementById("modal-content");
 document.getElementById("modal")?.classList.add("cashier-mode");content.innerHTML='<div class="cashier-screen-head"><button class="business-back" id="cashier-back">← Kembali</button><strong>'+b.icon+' Kaunter Cashier · '+esc(b.name)+'</strong><span>Akaun kedai: '+money(b.id).toLocaleString("en-US")+' S</span></div>'+cashierMarkup(b);
 content.querySelector("#cashier-back").onclick=()=>{document.getElementById("modal")?.classList.remove("cashier-mode");renderManage()};
 const keypad=content.querySelector("#cashier-keypad"),field=content.querySelector("#cashier-change-input");
 keypad?.querySelectorAll("[data-key]").forEach(key=>key.addEventListener("click",()=>{
  if(!field||field.disabled)return;
  const value=key.dataset.key;
  if(value==="clear")field.value="";
  else if(value==="back")field.value=field.value.slice(0,-1);
  else if(field.value.length<6)field.value+=value;
 }));
 content.querySelector("#cashier-submit")?.addEventListener("click",()=>{
  const input=content.querySelector("#cashier-change-input"),answer=Number(input?.value);
  if(input?.value===""||!Number.isInteger(answer)||answer<0){receiptMessage="Masukkan jumlah baki dalam nombor bulat.";receiptGood=false;renderCashier();return}
  if(answer!==customer.change){receiptMessage="Baki tidak tepat. Cuba kira semula!";receiptGood=false;const panel=document.getElementById("modal").querySelector(".modal-panel"),top=panel?.scrollTop;renderCashier();if(panel)panel.scrollTop=top||0;return}
  for(const x of customer.cart){stock[b.id][x.id]-=x.qty}
  accounts[b.id]=money(b.id)+customer.total;save();cashSave();
  receiptMessage="Betul! Transaksi berjaya. "+customer.total+" S dimasukkan ke akaun kedai.";receiptGood=true;
  const feedback=document.createElement("p");feedback.className="cashier-feedback good";feedback.textContent=receiptMessage;const tip=content.querySelector(".cashier-tip");if(tip)tip.replaceWith(feedback);else content.querySelector(".cashier-right")?.appendChild(feedback);
  const account=content.querySelector(".cashier-account strong");if(account)account.textContent=money(b.id).toLocaleString("en-US")+" S";
  const field=content.querySelector("#cashier-change-input");if(field)field.disabled=true;
  const button=content.querySelector("#cashier-submit");if(button){const next=button.cloneNode(true);next.textContent="Pelanggan seterusnya";button.replaceWith(next);next.onclick=()=>{createCustomer(b);renderCashier()}}
 });
}

function renderManage(){
 const b=selected,items=b.items.map(id=>({id,stock:stock[b.id]?.[id]||0})),hasStock=items.some(x=>x.stock>0),isOpen=!!opened[b.id],content=document.getElementById("modal-content");
 content.innerHTML='<button class="business-back" id="business-back">← Senarai perniagaan</button><div class="business-manage-head"><span>'+b.icon+'</span><div><h3>'+esc(b.name)+'</h3><p>'+esc(b.place)+'</p></div></div><div class="business-status"><span>Status operasi</span><strong class="'+(isOpen?"status-open":"status-closed")+'">'+(isOpen?"DIBUKA":"DITUTUP")+'</strong></div><p class="business-help">Stok kedai disimpan berasingan daripada Beg Simpanan pemain. Beli stok melalui Pasar Borong Perniagaan di bawah.</p><div class="business-stock-list">'+items.map(x=>'<div class="business-stock-row"><div><strong>'+esc(itemName(x.id))+'</strong><small>Stok kedai: '+x.stock+'</small></div></div>').join("")+'</div><section class="wholesale-section"><h3>🏷️ Pasar Borong Perniagaan</h3><p>Barang dibeli terus ke inventori kedai pada harga borong. Tidak masuk ke Beg Simpanan pemain.</p><div class="wholesale-list">'+b.items.map(id=>{const q=Number(restockQty[b.id+"_"+id]||5),unit=wholesale[id]||10;return '<article class="wholesale-row"><div><strong>'+esc(itemName(id))+'</strong><small>'+unit+' S / unit · Stok kedai: '+(stock[b.id]?.[id]||0)+'</small></div><div class="wholesale-controls"><button type="button" data-wholesale-qty="'+id+'" data-delta="-1">−</button><b>'+q+'</b><button type="button" data-wholesale-qty="'+id+'" data-delta="1">+</button><button type="button" class="wholesale-buy" data-wholesale-buy="'+id+'">Beli · '+(q*unit)+' S</button></div></article>'}).join("")+'</div></section><div class="business-actions"><button id="business-cashier" '+(!isOpen?"disabled":"")+' style="margin-bottom:8px">Bertugas sebagai cashier</button><button id="business-toggle" '+(!hasStock&&!isOpen?"disabled":"")+'>'+(isOpen?"Tutup perniagaan":"Buka perniagaan")+'</button></div><p class="business-footnote">'+(hasStock?"Stok tersedia untuk jualan.":"Kedai belum mempunyai stok. Tambahkan barang dahulu.")+'</p>';
 content.querySelector("#business-back").onclick=()=>renderList();
 content.querySelector("#business-cashier").onclick=()=>{customer=null;receiptMessage="";renderCashier()};
 content.querySelectorAll("[data-wholesale-qty]").forEach(btn=>btn.onclick=()=>{const id=btn.dataset.wholesaleQty,key=b.id+"_"+id;restockQty[key]=Math.max(1,Math.min(99,Number(restockQty[key]||5)+Number(btn.dataset.delta)));renderManage()});
 content.querySelectorAll("[data-wholesale-buy]").forEach(btn=>btn.onclick=()=>{const id=btn.dataset.wholesaleBuy,q=Math.max(1,Math.min(99,Number(restockQty[b.id+"_"+id]||5))),unit=wholesale[id]||10,totalCost=q*unit;if(!window.MagikaWallet?.spend(totalCost,"Borong stok "+itemName(id)+" ("+q+")")){alert("Syiling tidak mencukupi untuk pembelian borong.");return}stock[b.id]??={};stock[b.id][id]=(stock[b.id][id]||0)+q;save();renderManage()});
 content.querySelector("#business-toggle").onclick=()=>{opened[b.id]=!opened[b.id];renderManage()};
}
window.MagikaBusiness={open,getOwned:()=>owned.map(id=>businesses.find(b=>b.id===id)),getAvailable:()=>businesses.filter(b=>!owned.includes(b.id)),getStock:id=>({...stock[id]||{}}),getAccount:id=>money(id)};
document.querySelector('[data-panel="Perniagaan"]')?.addEventListener("click",e=>{e.preventDefault();e.stopImmediatePropagation();open()},true);
})();