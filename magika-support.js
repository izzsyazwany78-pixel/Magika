/* MAGIKA Support — static personal QR, manual contributions only. */
(() => {
  "use strict";
  function openSupport(){
    const modal=document.getElementById("modal"),title=document.getElementById("modal-title"),content=document.getElementById("modal-content");
    if(!modal||!title||!content)return;
    title.textContent="Sokongan MAGIKA";
    content.innerHTML='<section class="magika-support" aria-label="MAGIKA Support"><div class="ms-intro"><div class="ms-sigil" aria-hidden="true">✧</div><p class="ms-kicker">SERI MAHKOTA · TABUNG PEMBANGUNAN</p><h3>Sokong Pengembaraan Ini</h3><p>Setiap sumbangan membantu kami membangunkan dunia MAGIKA.</p></div><div class="ms-section"><img class="ms-qr-image" src="assets/magika-support-qr.webp" alt="Personal DuitNow QR untuk sokongan MAGIKA"><p class="ms-qr-note">Imbas QR menggunakan TNG eWallet atau aplikasi bank yang menyokong DuitNow QR. Masukkan sendiri jumlah yang ingin disumbangkan dalam aplikasi pembayaran.</p><p class="ms-qr-note">QR statik ini tidak menetapkan jumlah secara automatik. Sumbangan disemak dan direkodkan secara manual.</p></div><p class="ms-footnote">Sokongan adalah sukarela. Terima kasih kerana membantu pembangunan MAGIKA.</p></section>';
    modal.classList.add("magika-support-modal");modal.classList.remove("hidden");
  }
  document.addEventListener("click",event=>{const button=event.target.closest('[data-panel="Sokongan MAGIKA"]');if(!button)return;event.preventDefault();event.stopImmediatePropagation();openSupport()},true);
  window.MagikaSupport=Object.freeze({open:openSupport,paymentsEnabled:false});
})();
