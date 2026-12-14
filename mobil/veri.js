/* Örnek veri. Ürün adları ve görselleri Kale'nin sitesinden; bayi, fiyat, miktar, tarih ve kişi bilgileri uydurma örnektir. */
(() => {
const u = (id, dosya, grup, ad, kod, alis, birim, durum, ek = {}) => ({ id, gorsel: `../assets/urun/${dosya}.jpg`, grup, ad, kod, alis, birim, durum, ...ek });
window.KB = {
  bayi: { ad: 'Örnek Yapı Bayi', sehir: 'Adana', kod: 'ÖRN-0142' },
  urunler: [
    u('s1', 'seramik-1', 'Seramik', 'Calacatta Vela Beyaz Parlak 60x60', 'ÖRN-S-101', 620, 'm²', 'yayinda'),
    u('s2', 'seramik-2', 'Seramik', 'Calacatta Unique Porselen Plaka 120x280', 'ÖRN-S-102', 1180, 'm²', 'yeni'),
    u('s3', 'seramik-3', 'Seramik', 'KSF Woodline Meşe Mat 100x300', 'ÖRN-S-103', 990, 'm²', 'yayinda'),
    u('s4', 'seramik-4', 'Seramik', 'KSF Luxury Cement Gri Mat', 'ÖRN-S-104', 940, 'm²', 'gelecek', { tarih: 'Ocak 2027' }),
    u('s5', 'seramik-5', 'Seramik', 'Örnek Duvar Karosu 40x80', 'ÖRN-S-105', 500, 'm²', 'azalan', { firsat: 300, kalan: 30 }),
    u('v1', 'vitrifiye-1', 'Vitrifiye', 'Idea 2.0 Smart Asma Klozet', 'ÖRN-V-201', 3900, 'adet', 'yayinda'),
    u('v2', 'vitrifiye-2', 'Vitrifiye', 'Örnek Gömme Rezervuar', 'ÖRN-V-202', 2650, 'adet', 'kalkacak', { tarih: 'Şubat 2027 sonu', yerine: 'v4' }),
    u('v3', 'vitrifiye-3', 'Vitrifiye', 'Örnek Lavabo 60x45', 'ÖRN-V-203', 1750, 'adet', 'kalkacak', { tarih: 'Ocak 2027 sonu', yerine: 'v5' }),
    u('v4', 'vitrifiye-2', 'Vitrifiye', 'Örnek Gömme Rezervuar, yeni model', 'ÖRN-V-204', 2850, 'adet', 'yeni'),
    u('v5', 'vitrifiye-3', 'Vitrifiye', 'Örnek Lavabo 60x45, yeni model', 'ÖRN-V-205', 1890, 'adet', 'yeni'),
    u('b1', 'batarya-1', 'Batarya', 'Arris Lavabo Bataryası', 'ÖRN-B-301', 2100, 'adet', 'yayinda'),
    u('b2', 'batarya-2', 'Batarya', 'Örnek Banyo Bataryası', 'ÖRN-B-302', 2900, 'adet', 'azalan', { firsat: 2030, kalan: 18 }),
    u('b3', 'batarya-3', 'Batarya', 'Fontea Ankastre Duş Seti', 'ÖRN-B-303', 6400, 'adet', 'yeni'),
    u('k1', 'kalekim-2', 'Kalekim', '1054 Technoflex Esnek Yapıştırma Harcı', 'ÖRN-K-401', 310, 'torba', 'yayinda'),
    u('k2', 'kalekim-5', 'Kalekim', '2300 Fuga Flex Derz Dolgu', 'ÖRN-K-402', 120, 'paket', 'yayinda')
  ],
  magazalar: [
    { id: 'm1', ad: 'Merkez showroom', m2: 2400, onay: '02.11.2026', alanlar: [
      { id: 'a1', ad: 'Canlı mekân A: ebeveyn banyosu', tur: 'Canlı mekân', urunler: ['s2', 'v1', 'v2', 'b3'] },
      { id: 'a2', ad: 'Canlı mekân B: misafir banyosu', tur: 'Canlı mekân', urunler: ['s1', 'v3', 'b1'] },
      { id: 'a3', ad: 'Büyük ebat standı', tur: 'Stand', urunler: ['s3', 's4'] } ] },
    { id: 'm2', ad: 'Cadde mağazası', m2: 900, onay: '24.11.2026', alanlar: [
      { id: 'a4', ad: 'Batarya duvarı', tur: 'Stand', urunler: ['b1', 'b2', 'b3'] },
      { id: 'a5', ad: 'Canlı mekân: küçük banyo', tur: 'Canlı mekân', urunler: ['s5', 'v1', 'b1'] } ] },
    { id: 'm3', ad: 'İlçe mağazası', m2: 400, onay: '08.10.2026', alanlar: [
      { id: 'a6', ad: 'Karo standı', tur: 'Stand', urunler: ['s1', 's5'] },
      { id: 'a7', ad: 'Canlı mekân: aile banyosu', tur: 'Canlı mekân', urunler: ['v3', 'b2', 'k2'] } ] }
  ],
  duyurular: [
    { id: 'd1', tip: 'gorus', baslik: 'Yeni büyük ebat serisi için görüşünüz', tarih: 'Bugün', kisa: 'Hangi ebat ve yüzey sizde daha çok satar?', metin: 'Ocak ayında raflara girecek büyük ebat porselen plaka serisinde hangi yüzeyleri öne almamız gerektiğini sizden duymak istiyoruz.' },
    { id: 'd2', tip: 'iskonto', baslik: 'Aralık ayına özel %4 ek iskonto', tarih: 'Dün', kisa: 'Batarya grubunda, 31 Aralık’a kadar.', metin: 'Batarya grubunda 1 ile 31 Aralık 2026 arasında verilen siparişlere mevcut koşullarınıza ek %4 iskonto uygulanır. Fırsat fiyatlı ürünlerde geçerli değildir (örnek koşul). Kampanya stoklarla sınırlıdır.' },
    { id: 'd3', tip: 'bilgi', baslik: 'Üretimden kalkacak ürünler güncellendi', tarih: '11 Aralık', kisa: 'Teşhirdeki ürünlerinizi kontrol edin.', metin: 'Ocak ve Şubat 2027 sonunda üretimi duracak ürünler listeye eklendi. Teşhirlerinizde yerine geçecek ürünleri planlamanızı öneriyoruz.' }
  ]
};
})();

/* İki görünüm de aynı yerel örnek kayıtları okur. */
(() => {
  const D = window.KB;
  const oku = (k, v) => {
    try { return JSON.parse(localStorage.getItem('kb_' + k)) ?? v; }
    catch { return v; }
  };
  function yaz(k, v) {
    try { localStorage.setItem('kb_' + k, JSON.stringify(v)); return true; }
    catch { return false; }
  }
  const urun = id => D.urunler.find(x => x.id === id);
  const alanlar = D.magazalar.flatMap(m => m.alanlar.map(a => ({m,a})));
  const ilk = structuredClone({urunler:D.urunler, magazalar:D.magazalar});
  const siparisler = () => oku('siparis', []);
  const oran = t => t.length ? Math.round(100 * t.filter(x => x.durum !== 'kalkacak').length / t.length) : null;
  const metin = s => String(s ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const ara = s => String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').replace(/[^a-z0-9]/g,'');
  const asamalar = ['Kale onayı bekliyor','Onaylandı','Sevke hazır','Yolda','Teslim edildi'];
  const hata = 'Kaydedilemedi. Tarayıcının yerel depolama iznini kontrol edip tekrar deneyin.';
  function yenile() {
    const degisim = oku('kalkacak', {}), onay = oku('onay', {});
    const kayit = oku('alanlar', {});
    const ayrilan = siparisler().filter(s => s.durum > 0 && !s.ornek);
    D.urunler.forEach((x,i) => {
      const eski = ilk.urunler[i];
      x.durum = degisim[x.id] ? 'kalkacak' : eski.durum;
      x.yerine = degisim[x.id]?.yerine ?? eski.yerine;
      x.tarih = degisim[x.id] ? (degisim[x.id].tarih || 'Mart 2027 sonu') : eski.tarih;
      if (eski.kalan != null) x.kalan = Math.max(0,eski.kalan - ayrilan.reduce((n,s)=>n+(s.kalemler?.[x.id] || 0),0));
    });
    D.magazalar.forEach((m,i) => {
      m.onay = onay[m.id] || ilk.magazalar[i].onay;
      m.alanlar.forEach((a,j) => {
        a.urunler = (kayit[a.id] || ilk.magazalar[i].alanlar[j].urunler).filter(urun);
      });
    });
  }
  function kontrol(kalemler) {
    for (const [id,n] of Object.entries(kalemler)) {
      const x = urun(id);
      if (!x || ['gelecek','kalkacak'].includes(x.durum)) return (x?.ad || 'Ürün') + ' siparişe kapalı.';
      if (!Number.isSafeInteger(n) || n <= 0 || !Number.isSafeInteger(n*(x.firsat||x.alis))) return 'Geçerli bir pozitif tam sayı girin.';
      if (n > x.kalan) return `${x.ad} için kalan stok ${x.kalan} ${x.birim}. Miktarı azaltın veya ürünü çıkarın.`;
    }
    return '';
  }
  function sor(baslik, bilgi, eylem, tamam) {
    const kutu = document.createElement('dialog');
    kutu.setAttribute('aria-labelledby','soru');
    kutu.innerHTML = `<h2 id="soru">${metin(baslik)}</h2><p>${metin(bilgi)}</p>
      <form method="dialog"><button class="btn" value="evet">${metin(eylem)}</button> <button class="btn ik2" autofocus>Vazgeç</button></form>`;
    document.body.append(kutu);
    kutu.onclose = () => { kutu.remove(); if (kutu.returnValue === 'evet') tamam(); };
    kutu.showModal();
  }
  D.ekipOrnek = [
    { ad: 'Örnek Satış Temsilcisi 1', gorev: 'Showroom satış', durum: 'onay' },
    { ad: 'Örnek Satış Temsilcisi 2', gorev: 'Showroom satış', durum: 'onay' },
    { ad: 'Örnek Satış Temsilcisi 3', gorev: 'Proje satış', durum: 'katildi' },
    { ad: 'Örnek Satış Temsilcisi 4', gorev: 'Mağaza satış', durum: 'davet' }
  ];
  D.ekip = () => oku('ekip', D.ekipOrnek);
  D.ziyaretler = () => oku('ziyaret', [
    { no: 1, bayi: 'Örnek Yapı Bayi', tarih: '2026-12-22', saat: '11:00', konu: 'Teşhir kontrolü ve yeni büyük ebat serisi', durum: 'bekliyor' },
    { no: 2, bayi: 'Örnek Banyo Evi', tarih: '2026-12-24', saat: '14:00', konu: 'Teşhir güncellemesi', durum: 'teyit' }
  ]);
  D.gun = t => new Date(t+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'});
  D.ZDURUM = { bekliyor: ['uy','Teyit bekliyor'], teyit: ['ok','Bayi teyit etti'], ertele: ['k','Başka gün istendi'] };
  D.yayinGunu = () => oku('yayin','pazartesi') === 'ayin1' ? '1 Ocak Cuma, 09.00' : '14 Aralık Pazartesi, 09.00';
  D.sablon = () => oku('sablon','Doğum gününüz kutlu olsun. Emeğiniz için teşekkür ederiz. Kale');
  /* Projeler: bayinin sahada takip ettiği toplu işler. Proje, müşteri, fiyat ve yüzdeler örnektir. */
  D.PDURUM = { teklif: ['uy','Kale iskontosu bekleniyor'], takip: ['ok','Takipte'], kazanildi: ['ok','Kazanıldı'], kaybedildi: ['k','Kaybedildi'] };
  D.TDURUM = { bekliyor: ['uy','Bölge müdüründe'], onay: ['ok','Onaylandı'], red: ['k','Onaylanmadı'] };
  D.TTURLER = ['Ek iskonto', 'Numune', 'Teknik destek / şantiye ziyareti', 'Vade', 'Diğer'];
  D.projelerOrnek = [
    { id: 'p1', bayi: 'Örnek Yapı Bayi', ad: 'Örnek Konut Projesi, 120 daire', musteri: 'Örnek İnşaat (müteahhit)', yer: 'Adana, Sarıçam', urunler: 'Seramik, vitrifiye, batarya', metraj: '6.400 m² seramik, 240 vitrifiye takımı', durum: 'takip', iskonto: 12, talepler: [
      { no: 1, tur: 'Proje iskontosu', tarih: '2 Aralık', not: 'Proje listesi ve metraj gönderildi.', durum: 'onay', verilen: 12, cevap: 'Proje için %12 iskonto tanımlandı. Geçerlilik 31 Ocak 2027.' },
      { no: 2, tur: 'Ek iskonto', tarih: 'Bugün 09:12', rakip: 'Örnek Rakip Firma', rakipFiyat: 540, istenen: 4, not: 'Müteahhidin yanındayım, rakip teklifini masada gösterdi. Karar bu hafta verilecek.', durum: 'bekliyor' } ] },
    { id: 'p2', bayi: 'Örnek Yapı Bayi', ad: 'Örnek Otel, 80 oda', musteri: 'Örnek Mimarlık (mimar)', yer: 'Mersin, Erdemli', urunler: 'Büyük ebat seramik, asma klozet', metraj: '3.100 m² seramik, 80 asma klozet', durum: 'takip', iskonto: 10, talepler: [
      { no: 1, tur: 'Proje iskontosu', tarih: '18 Kasım', not: 'Otel banyoları için teklif istendi.', durum: 'onay', verilen: 10, cevap: '%10 iskonto onaylandı.' },
      { no: 2, tur: 'Numune', tarih: '5 Aralık', not: 'Mimar 3 yüzeyden numune istiyor.', durum: 'onay', cevap: 'Numuneler 9 Aralık’ta bayiye gönderildi.' } ] },
    { id: 'p3', bayi: 'Örnek Yapı Bayi', ad: 'Örnek Hastane Ek Binası', musteri: 'Örnek Yapı Ltd. (müteahhit)', yer: 'Adana, Yüreğir', urunler: 'Seramik, Kalekim', metraj: '4.800 m² seramik', durum: 'teklif', iskonto: null, talepler: [
      { no: 1, tur: 'Proje iskontosu', tarih: 'Dün', not: 'Metraj listesi eklendi. İhale 20 Aralık’ta.', durum: 'bekliyor' } ] },
    { id: 'p4', bayi: 'Örnek Yapı Bayi', ad: 'Örnek Site, 3 blok', musteri: 'Örnek Konut A.Ş. (müteahhit)', yer: 'Adana, Çukurova', urunler: 'Seramik, vitrifiye', metraj: '2.900 m² seramik, 96 vitrifiye takımı', durum: 'kazanildi', iskonto: 14, kapanis: '28 Ekim', talepler: [
      { no: 1, tur: 'Proje iskontosu', tarih: '2 Ekim', not: '', durum: 'onay', verilen: 12, cevap: '%12 onaylandı.' },
      { no: 2, tur: 'Ek iskonto', tarih: '20 Ekim', rakip: 'Örnek Rakip Firma', rakipFiyat: 480, istenen: 3, not: 'Rakip daha düşük verdi.', durum: 'onay', verilen: 2, cevap: '%2 ek iskonto verildi, %3 verilemiyor.' } ] },
    { id: 'p5', bayi: 'Örnek Yapı Bayi', ad: 'Örnek İş Merkezi', musteri: 'Örnek Yatırım (yatırımcı)', yer: 'Adana, Seyhan', urunler: 'Seramik', metraj: '1.700 m² seramik', durum: 'kaybedildi', iskonto: 9, kapanis: '15 Kasım', neden: 'Rakip fiyatı yaklaşık %8 daha düşüktü.', talepler: [
      { no: 1, tur: 'Proje iskontosu', tarih: '1 Kasım', not: '', durum: 'onay', verilen: 9, cevap: '%9 onaylandı.' },
      { no: 2, tur: 'Ek iskonto', tarih: '12 Kasım', rakip: 'Örnek Rakip Firma', rakipFiyat: 455, istenen: 6, not: '', durum: 'red', cevap: 'Bu metrajda ek iskonto verilemiyor.' } ] },
    { id: 'p6', bayi: 'Örnek Seramik Dünyası', ad: 'Örnek Okul Kampüsü', musteri: 'Örnek İnşaat Taahhüt (müteahhit)', yer: 'Mersin, Mezitli', urunler: 'Seramik, vitrifiye', metraj: '5.200 m² seramik', durum: 'takip', iskonto: 11, talepler: [
      { no: 1, tur: 'Proje iskontosu', tarih: '25 Kasım', not: '', durum: 'onay', verilen: 11, cevap: '%11 onaylandı.' },
      { no: 2, tur: 'Vade', tarih: 'Bugün 09:40', not: 'Müteahhit 90 gün vade istiyor.', durum: 'bekliyor' } ] },
    { id: 'p7', bayi: 'Örnek Mimari Market', ad: 'Örnek Rezidans', musteri: 'Örnek Proje (müteahhit)', yer: 'İstanbul, Kartal', urunler: 'Seramik, batarya', metraj: '7.800 m² seramik', durum: 'takip', iskonto: 13, talepler: [
      { no: 1, tur: 'Proje iskontosu', tarih: '30 Kasım', not: '', durum: 'onay', verilen: 13, cevap: '%13 onaylandı.' } ] }
  ];
  D.projeler = () => oku('proje', D.projelerOrnek);
  D.simdi = () => 'Bugün ' + new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  Object.assign(D,{oku,yaz,urun,alanlar,siparisler,oran,metin,ara,asamalar,hata,yenile,kontrol,sor});
  yenile();
})();
