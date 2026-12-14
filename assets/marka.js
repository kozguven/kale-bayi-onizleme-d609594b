/* Kale logosu tek yerden gelir; kaynak: kale/marka/. Koyu zeminde 'beyaz' sınıfı verilir. */
const MARKA_KOK = new URL('.', document.currentScript.src).href;
window.markaHtml = (extra = '') => `<span class="marka ${extra}"><img src="${MARKA_KOK}${extra === 'beyaz' ? 'kale-logo-beyaz.svg' : 'kale-logo.svg'}" alt="Kale"></span>`;
document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-marka]').forEach(e => { e.outerHTML = window.markaHtml(e.dataset.marka); }));
const IK = {
  geri: '<path d="M15 5l-7 7 7 7"/>', ana: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', teshir: '<path d="M4 5h16v11H4zM8 20h8M12 16v4"/>',
  duyuru: '<path d="M4 10v4h3l8 5V5L7 10zM18 9a4 4 0 0 1 0 6"/>', urun: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  siparis: '<path d="M4 5h2l2 11h10l2-8H7M10 20h.01M17 20h.01"/>', zil: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>', kisi: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20a7 7 0 0 1 14 0"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>'
};
const ik = a => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[a]}</svg>`;
Object.assign(IK,{
  tel:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  ok:'<path d="M4 12h16m-7-7 7 7-7 7"/>', ileri:'<path d="m9 5 7 7-7 7"/>',
  kat:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  bilgi:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7h.01"/>',
  dikkat:'<circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 17h.01"/>',
  uyari:'<path d="M10.3 4 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0zM12 10v4M12 17h.01"/>',
  kutu:'<path d="M2 7 12 2l10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 4.5l10 5V14"/>',
  mesaj:'<path d="M5 3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-8l-6 4v-4a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM7 11h.1M12 11h.1M17 11h.1"/>',
  grup:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M17 15a6 6 0 0 1 5 6"/>',
  magaza:'<path d="M3 11v10h18V11M3 4h18l1 6a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0zM9 21v-6h6v6"/>',
  bag:'<path d="m9 15 6-6M8 10l-4 4a4.25 4.25 0 0 0 6 6l4-4M10 8l4-4a4.25 4.25 0 0 1 6 6l-4 4"/>',
  yeni:'<path d="m12 2 3 6.6 7.2 1-5.3 5 1.3 7-6.2-3.5-6.2 3.5 1.3-7-5.3-5L9 8.6z"/>',
  proje:'<path d="M3 21h18M5 21V7l7-4v18M12 9l7 3v9M8 10h.01M8 14h.01M8 18h.01M15.5 15h.01M15.5 18h.01"/>',
  zaman:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>'
});
document.querySelectorAll('[data-ikon]').forEach(el=>el.outerHTML=ik(el.dataset.ikon));
