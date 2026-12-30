/* MAGIKA Support — simple manual QR support, no gateway or automatic verification. */
(() => {
  "use strict";
  const presets=[5,10,20];
  const money=value=>"RM "+Number(value).toFixed(2);
  function openSupport(){
    const modal=document.getElementById("modal"),title=document.getElementById("modal-title"),content=document.getElementById("modal-content");
    if(!modal||!title||!content)return;
    title.textContent="Sokongan MAGIKA";
    content.innerHTML='<section class="magika-support" aria-label="MAGIKA Support"><div class="ms-intro"><div class="ms-sigil" aria-hidden="true">✧</div><p class="ms-kicker">SERI MAHKOTA · TABUNG PEMBANGUNAN</p><h3>Sokong Pengembaraan Ini</h3><p>Setiap sokongan membantu kami membangunkan dunia MAGIKA.</p></div><div class="ms-section"><label class="ms-label">Pilih jumlah sokongan</label><div class="ms-presets">'+presets.map(a=>'<button type="button" class="ms-amount" data-amount="'+a+'" aria-pressed="false">'+money(a)+'</button>').join("")+'</div><label class="ms-label" for="ms-custom">Atau masukkan jumlah sendiri</label><div class="ms-custom-wrap"><span>RM</span><input id="ms-custom" type="number" min="1" max="10000" step="0.01" inputmode="decimal" placeholder="Contoh: 15.00"></div><p class="ms-selected" id="ms-selected">Belum memilih jumlah.</p></div><div id="ms-qr-wrap" hidden><div class="ms-qr-amount" id="ms-qr-amount"></div><img class="ms-qr-image" src="assets/magika-support-qr.png" alt="Personal payment QR for MAGIKA support"><p class="ms-qr-note">Imbas menggunakan TNG eWallet atau aplikasi bank yang menyokong QR ini. Masukkan jumlah yang dipilih secara manual sebelum mengesahkan pembayaran.</p><p class="ms-qr-note">QR statik ini tidak mengisi jumlah secara automatik. Pembayaran disemak secara manual.</p></div><button type="button" class="ms-pay" id="ms-pay" disabled>SOKONG</button><p class="ms-footnote">Sokongan adalah sukarela. Terima kasih kerana membantu pembangunan MAGIKA.</p></section>';
    const selected=content.querySelector("#ms-selected"),custom=content.querySelector("#ms-custom"),pay=content.querySelector("#ms-pay"),qr=content.querySelector("#ms-qr-wrap"),qrAmount=content.querySelector("#ms-qr-amount");
    let amount=null;
    function choose(value,source){const n=Number(value);amount=Number.isFinite(n)&&n>=1&&n<=10000?Math.round(n*100)/100:null;content.querySelectorAll("[data-amount]").forEach(b=>{const active=b===source&&amount!==null;b.classList.toggle("is-selected",active);b.setAttribute("aria-pressed",String(active))});selected.textContent=amount===null?"Masukkan jumlah antara RM1.00 hingga RM10,000.00.":"Jumlah dipilih: "+money(amount);pay.disabled=amount===null;qr.hidden=true;pay.textContent="SOKONG";}
    content.querySelectorAll("[data-amount]").forEach(b=>b.addEventListener("click",()=>{custom.value="";choose(b.dataset.amount,b)}));
    custom.addEventListener("input",()=>choose(custom.value,null));
    pay.addEventListener("click",()=>{if(!amount)return;qrAmount.textContent=money(amount);qr.hidden=false;pay.hidden=true;});
    modal.classList.add("magika-support-modal");modal.classList.remove("hidden");
  }
  document.addEventListener("click",event=>{const button=event.target.closest('[data-panel="Sokongan MAGIKA"]');if(!button)return;event.preventDefault();event.stopImmediatePropagation();openSupport()},true);
  window.MagikaSupport=Object.freeze({open:openSupport,paymentsEnabled:false});
})();
