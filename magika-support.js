/* MAGIKA Support — payment integration remains disabled until provider approval. */
(() => {
  "use strict";
  const CONFIG = Object.freeze({ paymentsEnabled:false, presets:[5,10,20], minimum:1, maximum:10000 });
  const money = value => "RM " + Number(value).toFixed(2);

  function openSupport() {
    const modal = document.getElementById("modal");
    const title = document.getElementById("modal-title");
    const content = document.getElementById("modal-content");
    if (!modal || !title || !content) return;
    title.textContent = "Sokongan MAGIKA";
    content.innerHTML =
      '<section class="magika-support" aria-label="MAGIKA Support">' +
        '<div class="ms-intro"><div class="ms-sigil" aria-hidden="true">✧</div>' +
        '<p class="ms-kicker">SERI MAHKOTA · TABUNG PEMBANGUNAN</p>' +
        '<h3>Sokong Pengembaraan Ini</h3><p>Setiap sokongan membantu kami membangunkan dunia MAGIKA.</p></div>' +
        '<div class="ms-section"><label class="ms-label">Pilih jumlah sokongan</label>' +
        '<div class="ms-presets">' + CONFIG.presets.map(amount => '<button type="button" class="ms-amount" data-amount="' + amount + '" aria-pressed="false">' + money(amount) + '</button>').join("") + '</div>' +
        '<label class="ms-label" for="ms-custom">Atau masukkan jumlah sendiri</label>' +
        '<div class="ms-custom-wrap"><span>RM</span><input id="ms-custom" type="number" min="1" max="10000" step="0.01" inputmode="decimal" placeholder="Contoh: 15.00"></div>' +
        '<p class="ms-selected" id="ms-selected" aria-live="polite">Belum memilih jumlah.</p></div>' +
        '<div class="ms-provider"><div class="ms-provider-icon" aria-hidden="true">▦</div><div><strong>DuitNow QR</strong><small>Boleh dibayar menggunakan TNG eWallet atau aplikasi bank yang menyokong DuitNow QR.</small></div><span class="ms-status">BELUM AKTIF</span></div>' +
        '<div class="ms-notice" role="status"><strong>Payment belum tersedia</strong><p>MAGIKA sedang menyediakan integrasi payment gateway. QR dan pembayaran sebenar hanya akan diaktifkan selepas kelulusan merchant dan konfigurasi keselamatan selesai.</p></div>' +
        '<button type="button" class="ms-pay" id="ms-pay" disabled>Payment belum tersedia</button>' +
        '<p class="ms-footnote">Jangan pindahkan wang ke akaun peribadi melalui halaman ini. MAGIKA tidak akan meminta bukti pembayaran atau maklumat perbankan sebelum checkout rasmi diaktifkan.</p>' +
      '</section>';

    const selected = content.querySelector("#ms-selected");
    const custom = content.querySelector("#ms-custom");
    const buttons = [...content.querySelectorAll("[data-amount]")];
    function setAmount(value, source) {
      const parsed = Number(value);
      const amount = Number.isFinite(parsed) && parsed >= CONFIG.minimum && parsed <= CONFIG.maximum ? Math.round(parsed * 100) / 100 : null;
      buttons.forEach(button => {
        const active = source === button && amount !== null;
        button.classList.toggle("is-selected", active);
        button.setAttribute("aria-pressed", String(active));
      });
      selected.textContent = amount === null ? "Masukkan jumlah antara RM1.00 hingga RM10,000.00." : "Jumlah dipilih: " + money(amount);
    }
    buttons.forEach(button => button.addEventListener("click", () => {
      custom.value = "";
      setAmount(button.dataset.amount, button);
    }));
    custom.addEventListener("input", () => setAmount(custom.value, null));
    // Intentionally no checkout request until provider approval and secure backend setup.
    modal.classList.add("magika-support-modal");
    modal.classList.remove("hidden");
  }

  document.addEventListener("click", event => {
    const button = event.target.closest('[data-panel="Sokongan MAGIKA"]');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openSupport();
  }, true);
  window.MagikaSupport = Object.freeze({ open:openSupport, paymentsEnabled:CONFIG.paymentsEnabled });
})();