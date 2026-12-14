(() => {
'use strict';
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const D = window.KB, ana = $('#ana');
const urun = id => D.urunler.find(x => x.id === id);
const para = n => n.toLocaleString('tr-TR') + ' ₺';
const BOLGELER = ['Akdeniz', 'Marmara', 'Ege', 'İç Anadolu'];
/* Uydurma bayi listesi: yalnız ekran örneği */
const BAYILER = [
  ['Örnek Yapı Bayi', 'Adana', 'Akdeniz', 'Ana bayi', 3, null, '24.11.2026'],
  ['Örnek Seramik Dünyası', 'Mersin', 'Akdeniz', 'Ana bayi', 2, 94, '05.12.2026'],
  ['Örnek Banyo Evi', 'Antalya', 'Akdeniz', 'Tali bayi', 1, 61, '18.08.2026'],
  ['Örnek Mimari Market', 'İstanbul', 'Marmara', 'Ana bayi', 2, 88, '30.11.2026'],
  ['Örnek Karo Merkezi', 'Bursa', 'Marmara', 'Tali bayi', 1, 72, '02.10.2026'],
  ['Örnek Yapı Dekor', 'İzmir', 'Ege', 'Ana bayi', 1, 97, '08.12.2026'],
  ['Örnek Banyo Galerisi', 'Ankara', 'İç Anadolu', 'Ana bayi', 2, 79, '12.09.2026']
];
const teshirde = id => { const n = D.magazalar.filter(m => m.alanlar.some(a => a.urunler.includes(id))).length; return n; };

const S = { sayfa: 'ozet', bolge: '', rol: 'pazarlama', arama:'', filtre:'tum', sipFiltre:'tum', taslak: { baslik: 'Yeni büyük ebat serisi için görüşünüz', metin: 'Hangi yüzeyi öne almalıyız?', hedef: 'Tüm bayiler', tur: 'Görüş toplama' } };
const toast = m => { const b = $('#bildirim'); b.textContent = m; b.classList.add('goster'); clearTimeout(toast.t); toast.t = setTimeout(() => b.classList.remove('goster'), 2600); };
const ornekSiparis = [
  { no: 'KB-2588', bayi: 'Örnek Seramik Dünyası', ozet: '60 m² Örnek Duvar Karosu 40x80', tutar: 18000, durum: 2 },
  { no: 'KB-2594', bayi: 'Örnek Yapı Dekor', ozet: '6 adet Örnek Banyo Bataryası', tutar: 12180, durum: 3 }
];
const liste = () => BAYILER.map((b, i) => ({ i, ad: b[0], sehir: b[1], bolge: b[2], tip: b[3], magaza: b[4], oran: b[5], onay: b[6] }))
  .filter(b => !S.bolge || b.bolge === S.bolge);
const cubuk = (ad, o, sag) => `<div class="cubuk"><span>${ad}</span><i><b style="width:${o}%"></b></i><em>${sag}</em></div>`;
const bas = (ad, sag = '') => `<div class="bas"><h1>${ad}</h1>${sag}<select data-degis="rol" aria-label="Görünüm"><option value="pazarlama"${S.rol === 'pazarlama' ? ' selected' : ''}>Kale merkez</option><option value="bolge"${S.rol === 'bolge' ? ' selected' : ''}>Akdeniz bölge müdürü</option></select></div>`;
const bolgeSec = () => S.rol === 'bolge' ? '<span class="kul">Yalnız Akdeniz bölgesi</span>' : `<select data-degis="bolge" aria-label="Bölge"><option value="">Tüm bölgeler</option>${BOLGELER.map(b => `<option${S.bolge === b ? ' selected' : ''}>${b}</option>`).join('')}</select>`;

const {siparisler,oku,yaz,metin,ara,asamalar:ASAMA,sor}=D;
const gecenGun = s => Math.round((new Date('2026-12-13') - new Date(s.split('.').reverse().join('-')))/864e5);
const takip = b => b.oran===null || b.oran<75 || gecenGun(b.onay)>45;
const oran = n => n===null?'Veri yok':'%'+n;
function ort(l) {
  const dolu=l.filter(b=>b.oran!==null);
  return dolu.length?Math.round(dolu.reduce((t,b)=>t+b.oran,0)/dolu.length):null;
}
const tarih = s => s.split('.').reverse().map(x=>x.padStart(2,'0')).join('');
const tumSiparis = () => [...siparisler().map(s=>({...s,canli:true})),...ornekSiparis]
  .filter(s=>liste().some(b=>b.ad===s.bayi));
const bekleyen = () => tumSiparis().filter(s=>!s.durum).length;
const bos = (b,t) => `<div class="bos"><strong>${b}</strong><p>${t}</p></div>`;
const hatirlat = b => oku('hatirlat',{})[b.i] ? '<span class="rozet ok">Hatırlatıldı</span>':
  `<button class="btn ik2" data-act="hatirlat:${b.i}">Hatırlat</button>`;
const tablo = (sutun, satirlar) => `<div class="tablo"><table><thead><tr>${sutun.map(s=>`<th>${s}</th>`).join('')}</tr></thead>
  <tbody>${satirlar.map(row=>`<tr>${row.map((r,i)=>`<td data-baslik="${sutun[i]}">${r}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function bayiTablo(l,kisa=false) {
  if(!l.length) return kisa?bos('Takip gereken bayi yok','Seçili bölgedeki bayiler eşik değerin üzerinde.'):
    bos('Bayi bulunamadı','Aramayı veya filtreyi değiştirin.')+'<button class="btn ik2" data-act="temizle">Aramayı ve filtreyi temizle</button>';
  return tablo(['Bayi','Şehir',...(kisa?[]:['Bölge','Mağaza']),'Teşhir güncelliği','Son onay',''],
    l.map(b=>[`<button class="ad" data-git="bayi:${b.i}">${b.ad} ${ik('ileri')}</button>${kisa?'':'<small>'+b.tip+'</small>'}`,b.sehir,
      ...(kisa?[]:[b.bolge,b.magaza]),b.oran==null?'Veri yok':cubuk('',b.oran,oran(b.oran)),b.onay,hatirlat(b)]));
}
function sonuc(){
  const l=liste().filter(b=>ara(b.ad+b.sehir).includes(ara(S.arama)) && (S.filtre==='tum'|| (S.filtre==='takip'?takip(b):!oku('hatirlat',{})[b.i])));
  return bayiTablo(l.sort((a,b)=>a.oran-b.oran || tarih(a.onay).localeCompare(tarih(b.onay))));
}
const projeler = () => D.projeler().filter(p=>liste().some(b=>b.ad===p.bayi));
const talepBekleyen = () => projeler().reduce((n,p)=>n+p.talepler.filter(t=>t.durum==='bekliyor').length,0);
const E={
  ozet:()=>{
    const l=liste(), takipler=l.filter(takip).sort((a,b)=>a.oran-b.oran);
    const kpi=[['Bayi',l.length,'bayiler'],['Teşhir güncelliği',oran(ort(l)),'bayiler'],['Takip gereken',takipler.length,'takip'],['Onay bekleyen',bekleyen(),'bekleyen'],['Kalkacak ürünü sergileyen mağaza (örnek)',D.magazalar.filter(m=>m.alanlar.some(a=>a.urunler.some(id=>urun(id).durum==='kalkacak'))).length,'bayiler'],['Fazla stoktan sipariş (örnek)',para(tumSiparis().reduce((t,s)=>t+s.tutar,0)),'bayiler']];
    return `${bas('Genel bakış',bolgeSec())}
    <section class="kpi">${kpi.map(([a,b,c])=>`<button data-act="ozet:${c}"><span>${a}</span><b>${b}</b></button>`).join('')}</section>
    <section class="kart"><div class="satir"><h2>Takip gereken bayiler</h2><button class="ad" data-act="ozet:bayiler">Tüm bayiler ${ik('ileri')}</button></div>
    ${bayiTablo(takipler,true)}
    <small>Oranı %75’in altında olan ya da 45 gündür teşhirini onaylamayan bayiler. Süreyi Kale belirler.</small></section>
    <section class="kart"><h2>${S.bolge?'Bayilere':'Bölgelere'} göre teşhir güncelliği</h2>
    ${(S.bolge?l.map(b=>[b.ad,b.oran,b.i]):BOLGELER.map(x=>[x,ort(l.filter(b=>b.bolge===x))])).map(([ad,o,i])=>
      `<button class="grafik" ${S.bolge?`data-git="bayi:${i}"`:`data-act="bolge:${ad}"`}>${cubuk(ad,o||0,oran(o))}</button>`).join('')}
    <small>Güncellik, kalkacak ürünü olmayan teşhir payıdır; son onay tarihi ayrıca izlenir. Bölge ortalaması kayıtlı bayi oranlarından hesaplanır.</small></section>`;
  },
  bayiler:()=>`${bas('Bayiler ve teşhir',bolgeSec())}<section class="kart"><div class="arac">
    <input type="search" id="ara" aria-label="Bayi veya şehir ara" placeholder="Bayi veya şehir ara" value="${metin(S.arama)}">
    <select data-degis="filtre" aria-label="Takip durumu">${[['tum','Tüm bayiler'],['takip','Takip gerekenler'],['yok','Hatırlatılmayanlar']].map(([k,a])=>`<option value="${k}" ${S.filtre===k?'selected':''}>${a}</option>`).join('')}</select>
    </div><div id="sonuc">${sonuc()}</div></section>`,
  bayi:i=>{
    const b=liste().find(b=>b.i===+i);
    if(!b) return E.bayiler();
    const detay=b.i===0?D.magazalar.map(m=>{
      const t=m.alanlar.flatMap(a=>a.urunler.map(urun));
      return `<section class="kart"><h2>${m.ad} · ${m.m2.toLocaleString('tr-TR')} m²</h2>
      <p>Son onay ${m.onay} · Güncellik ${oran(D.oran(t))}</p>
      ${tablo(['Alan','Ürün','Kod','Durum'],m.alanlar.flatMap(a=>a.urunler.length?a.urunler.map(id=>{
        const x=urun(id);
        return [a.ad,x.ad,x.kod,x.durum==='kalkacak'?`<span class="rozet uy">Kalkacak · ${x.tarih}</span>`:'Güncel'];
      }):[[a.ad,'Alan boş','—','—']]).sort((a,b)=>Number(b[3].includes('Kalkacak'))-Number(a[3].includes('Kalkacak'))))}</section>`;
    }).join(''):bos('Bu bayi için alan ayrıntısı yok','Örnek kayıtta yalnızca mağaza sayısı, güncellik ve son onay bilgisi var.');
    return `<button class="ad" data-git="bayiler">${ik('geri')} Bayi listesi</button>${bas(b.ad,hatirlat(b))}
      <section class="kart"><h2>${b.sehir} · ${b.bolge} · ${b.tip}</h2>
      ${b.magaza} mağaza · Güncellik ${oran(b.oran)} · Son onay ${b.onay}</section>${detay}`;
  },
  urunler: () => `${bas('Ürün yaşam döngüsü', '<button class="btn ik2" data-act="excel">Excel ile toplu güncelle</button>')}<div class="tablo"><table><tr><th></th><th>Ürün</th><th>Grup</th><th>Durum</th><th>Teşhirde (örnek bayi)</th><th></th></tr>
    ${D.urunler.map(x => { const d = x.durum;
      const rz = { yayinda: ['ok', 'Yayında'], yeni: ['ok', 'Yeni'], gelecek: ['', 'Yakında'], azalan: ['k', 'Stoğu azalıyor'], kalkacak: ['uy', 'Kalkacak'] }[d];
      return `<tr><td><img src="${x.gorsel}" alt=""></td><td><strong>${x.ad}</strong><small>${x.kod}</small></td><td>${x.grup}</td><td><span class="rozet ${rz[0]}">${rz[1]}</span><small>${x.tarih || ''}</small></td><td>${teshirde(x.id)} mağaza</td>
      <td>${d !== 'kalkacak' && d !== 'gelecek' ? `<button class="btn ik2" data-act="kalkacak:${x.id}">Üretim bitişini bildir</button>` : ''}</td></tr>`; }).join('')}</table></div>
    <p class="not">Bir ürün “üretimden kalkacak” yapılınca, teşhirinde o ürün olan bayilere uyarı gider.</p>`,

  duyurular: () => { const t = S.taslak;
    return `${bas('Duyuru ve görüş')}<div class="iki"><div class="kart"><h2>Yeni duyuru</h2><div class="form">
    <label>Tür<select data-taslak="tur">${['Görüş toplama', 'Kampanya', 'Bilgilendirme'].map(x => `<option${t.tur === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
    <label>Hedef<select data-taslak="hedef">${['Tüm bayiler', 'Akdeniz bölgesi', 'Ana bayiler', 'Tali bayiler'].map(x => `<option${t.hedef === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
    <label>Başlık<input data-taslak="baslik" value="${metin(t.baslik)}"></label><label>Metin<textarea data-taslak="metin">${metin(t.metin)}</textarea></label>
    <button class="btn" data-act="yayinla">Duyuruyu kontrol et</button></div><p class="not">Ticari iletiler için her kanalın izni ayrı kontrol edilir. Prototipte gönderim yapılmaz.</p></div>
    <div><div class="kart"><h2>Bayide görünümü</h2><div class="onizleme"><small>Kale’den</small><strong id="ob">${metin(t.baslik)}</strong><p id="om">${metin(t.metin)}</p></div></div>
    <div class="kart" style="margin-top:16px"><h2>Görüş sonuçları: büyük ebat serisi</h2>${cubuk('Parlak mermer', 54, '%54')}${cubuk('Mat beton', 29, '%29')}${cubuk('Ahşap', 17, '%17')}<small><span class="rozet uy">ÖRNEK</span> Sonuçlar gerçek değildir. Okunma: 5 / 7 örnek bayi.</small></div></div></div>`; },

  ziyaret: () => {
    const bayiler=liste(), l=D.ziyaretler().filter(z=>bayiler.some(b=>b.ad===z.bayi)).sort((a,b)=>a.tarih.localeCompare(b.tarih));
    return bas('Ziyaret takvimi',bolgeSec())+`<div class="iki"><div class="kart"><h2>Planlı ziyaretler</h2>${l.length?tablo(['Tarih','Bayi','Konu','Durum'],l.map(z=>[`<strong>${D.gun(z.tarih)}</strong><small>${z.saat}</small>`,metin(z.bayi),metin(z.konu),`<span class="rozet ${D.ZDURUM[z.durum][0]}">${D.ZDURUM[z.durum][1]}</span>`])):bos('Planlı ziyaret yok','Sağdaki formdan ekleyin.')}</div>
    <div class="kart"><h2>Yeni ziyaret</h2><div class="form"><label>Bayi<select id="zbayi">${bayiler.map(b=>`<option>${b.ad}</option>`).join('')}</select></label>
    <label>Tarih<input type="date" id="ztarih" value="2027-01-05" min="2026-12-14"></label><label>Saat<input type="time" id="zsaat" value="11:00"></label>
    <label>Konu<input id="zkonu" value="Teşhir kontrolü"></label><button class="btn" data-act="zekle">Ziyareti planla</button></div>
    <p class="not">Bayi telefonunda görür ve teyit eder.</p></div></div>`;
  },
  kutlama: () => {
    const e=D.ekip(), onay=e.filter(k=>k.durum==='onay').length;
    return `${bas('Özel gün mesajları')}<div class="iki"><div class="kart"><h2>Mesaj metni</h2><div class="form"><label>Doğum günü<textarea id="sablon">${metin(D.sablon())}</textarea></label><button class="btn" data-act="sablon">Metni kaydet</button></div>
    <p class="not">Mesaj, yalnız kendi onayını vermiş çalışana özel gününde kendiliğinden gider. Prototipte gönderim yapılmaz.</p></div>
    <div class="kart"><h2>${D.bayi.ad}</h2>${cubuk('Onay veren',e.length?100*onay/e.length:0,onay+' / '+e.length)}<small>Doğum tarihleri bu ekranda gösterilmez.</small></div></div>`;
  },
  stok: () => `${bas('Stok ve fırsat', '<button class="btn ik2" data-act="excel">Stok dosyası yükle</button>')}<section class="kart"><div class="arac"><label>Liste yayın günü <select data-degis="yayin"><option value="pazartesi">Her pazartesi sabahı</option><option value="ayin1"${D.oku('yayin','pazartesi')==='ayin1'?' selected':''}>Ayın 1'i</option></select></label><small>Sıradaki yayın: ${D.yayinGunu()} (örnek). Bütün yetkili bayilere aynı anda açılır.</small></div></section><div class="tablo"><table><tr><th></th><th>Ürün</th><th>Liste alış</th><th>Fırsat alış fiyatı</th><th>Kalan</th><th>Görünürlük</th></tr>
    ${D.urunler.filter(x => x.durum === 'azalan').map(x => `<tr><td><img src="${x.gorsel}" alt=""></td><td><strong>${x.ad}</strong><small>${x.kod}</small></td><td>${para(x.alis)}</td><td><strong>${para(x.firsat)}</strong></td><td>${x.kalan} ${x.birim}</td><td>Kale belirler (örnek: ana bayiler)</td></tr>`).join('')}</table></div>
    <p class="not">Fiyatlar örnektir. Uygulama yalnız bayi alış fiyatını gösterir; bayinin satış fiyatını belirlemez. Sipariş sırası gönderim saatine göre tutulur; ayırma süresi ve bayi başı üst sınır Kale’nin kuralıdır.</p>`,

  siparisler:()=>{
    const l=tumSiparis().filter(s=>S.sipFiltre==='tum'||!s.durum).sort((a,b)=>Number(!b.durum)-Number(!a.durum));
    return bas('Siparişler',bolgeSec())+`<section class="kart">
      <div class="arac"><select data-degis="sipFiltre" aria-label="Sipariş durumu"><option value="tum">Tüm siparişler</option><option value="bekleyen" ${S.sipFiltre==='bekleyen'?'selected':''}>Onay bekleyenler</option></select>
      ${S.rol==='bolge'?'<small>Bölgenizin siparişlerini izleyebilirsiniz. Onayı Kale merkez verir.</small>':''}</div>
      ${l.length?tablo(['No','Bayi ve teslimat','İçerik','Tutar (KDV hariç)','Durum',''],l.map(s=>{
        const hata=s.durum===-1?metin(s.neden):s.canli && !s.durum && s.kalemler?D.kontrol(s.kalemler):'';
        return [`<strong>${metin(s.no)}</strong>`,metin(s.bayi)+`<small>${metin(s.magaza)}</small>`,metin(s.ozet),para(s.tutar),
          `<span class="rozet ${s.durum>0?'ok':'uy'}">${s.durum===-1?'Onaylanmadı':ASAMA[s.durum]}</span>${hata?`<small class="hata">${hata}</small>`:''}`,
          s.canli && s.durum>=0 && s.durum<4 && S.rol!=='bolge'?
          hata?`<button class="btn ik2" data-act="iade:${metin(s.no)}">Düzeltme iste</button>`:`<button class="btn" data-act="ilerlet:${metin(s.no)}:${s.durum}">${['Onayla','Sevke hazırla','Yola çıktı','Teslim edildi'][s.durum]}</button>`:''];
      })):bos('Bu görünümde sipariş yok','Filtreyi değiştirin veya bayi uygulamasından örnek sipariş oluşturun.')}
      ${S.sipFiltre!=='tum'?'<button class="ad" data-git="siparisler">Tüm siparişleri gör</button>':''}
      ${S.rol!=='bolge' && (!S.bolge||S.bolge==='Akdeniz')?'<a class="ad" href="../mobil/index.html#tur:firsat">Bayi uygulamasında sipariş oluştur</a>':''}</section>`;
  },
  projeler: () => {
    const l=projeler(), bek=l.flatMap(p=>p.talepler.filter(t=>t.durum==='bekliyor').map(t=>({p,t})));
    const iskontolu=t=>t.tur==='Ek iskonto'||t.tur==='Proje iskontosu';
    return bas('Projeler ve talepler',bolgeSec())+`<section class="kart"><h2>Cevap bekleyen talepler (${bek.length})</h2>
      ${bek.length?bek.map(({p,t})=>`<div class="talep"><div><span class="rozet uy">${metin(t.tur)}</span> <small>${metin(t.tarih)}</small>
        <h3>${metin(p.ad)}</h3><p>${metin(p.bayi)} · ${metin(p.musteri)} · ${metin(p.metraj)}</p>
        <p>Mevcut iskonto: <b>${p.iskonto==null?'yok':'%'+p.iskonto}</b>${t.istenen?` · İstenen ek: <b>%${t.istenen}</b>`:''}${t.rakip||t.rakipFiyat?` · Rakip: ${metin(t.rakip||'belirtilmedi')}${t.rakipFiyat?' '+para(t.rakipFiyat)+' / m²':''}`:''}</p>
        ${t.not?`<p class="alinti">${metin(t.not)}</p>`:''}</div>
        <div class="form">${iskontolu(t)?`<label>${t.tur==='Proje iskontosu'?'Proje iskontosu':'Verilecek ek iskonto'}, %<input id="ver-${p.id}-${t.no}" inputmode="numeric" value="${t.istenen||''}"></label>`:''}
        <label>Bayiye not<input id="cev-${p.id}-${t.no}" placeholder="Örn. geçerlilik 31 Ocak"></label>
        <div><button class="btn" data-act="tcevap:${p.id}:${t.no}:onay">Onayla</button> <button class="btn ik2" data-act="tcevap:${p.id}:${t.no}:red">Onaylanmadı</button></div></div></div>`).join(''):bos('Bekleyen talep yok','Bayi sahadan talep gönderdiğinde burada görünür ve bölge müdürüne bildirim gider.')}</section>
      <section class="kart"><h2>Tüm projeler</h2>${l.length?tablo(['Proje','Bayi','Müşteri','Durum','İskonto','Talep'],l.map(p=>[`<strong>${metin(p.ad)}</strong><small>${metin(p.yer)}</small>`,metin(p.bayi),metin(p.musteri),
        `<span class="rozet ${D.PDURUM[p.durum][0]}">${D.PDURUM[p.durum][1]}</span>${p.neden?`<small>${metin(p.neden)}</small>`:''}`,p.iskonto==null?'—':'%'+p.iskonto,p.talepler.length])):bos('Proje yok','Bayiler projelerini uygulamadan ekler.')}
      <small>Kazanılan ve kaybedilen projeler, verilen iskontolar ve rakip fiyatları bölge bazında raporlanır. Proje, müşteri ve fiyatlar örnektir.</small></section>
      <a class="ad" href="../mobil/index.html#tur:projeler">Bayi uygulamasında talep gönder</a>`;
  },
  ayarlar: () => `${bas('Bağlantılar ve ayarlar')}<div class="tablo"><table><tr><th>Bağlantı</th><th>Durum</th><th>Not</th></tr>
    <tr><td><strong>Kale sipariş ve stok sistemi</strong></td><td><span class="rozet uy">Kale ile netleşecek</span></td><td>Kale bağlantı ve test ortamı verirse sipariş cari hesaba işlenir; yoksa dosya ile aktarılır.</td></tr>
    <tr><td><strong>Bayi muhasebesi (Logo ve diğerleri)</strong></td><td><span class="rozet">Aktarım dosyası</span></td><td>Bayiye özel doğrudan bağlantı sonraki aşamada.</td></tr>
    <tr><td><strong>Vade (DBS)</strong></td><td><span class="rozet">Mevcut tanım</span></td><td>Uygulama ödeme almaz, banka işlemi yapmaz.</td></tr>
    <tr><td><strong>Ticari ileti izinleri (İYS)</strong></td><td><span class="rozet">Kanal bazında</span></td><td>Metinleri Kale hukuk birimi onaylar.</td></tr></table></div>`
};
const MENU = [['ozet', 'Özet'], ['bayiler', 'Bayiler ve teşhir'], ['projeler', 'Projeler ve talepler'], ['urunler', 'Ürünler'], ['duyurular', 'Duyuru ve görüş'], ['stok', 'Stok ve fırsat'], ['ziyaret', 'Ziyaretler'], ['kutlama', 'Özel günler'], ['siparisler', 'Siparişler'], ['ayarlar', 'Bağlantılar']];

const ikonlar={projeler:'proje',ozet:'ana',bayiler:'magaza',urunler:'kutu',duyurular:'duyuru',stok:'kat',ziyaret:'zaman',kutlama:'mesaj',siparisler:'siparis',ayarlar:'bag'};
function ciz(odak=false) {
  D.yenile();
  BAYILER[0][5]=D.oran(D.alanlar.flatMap(({a})=>a.urunler.map(urun)));
  BAYILER[0][6]=D.magazalar.map(m=>m.onay).sort((a,b)=>tarih(b).localeCompare(tarih(a)))[0];
  const nav=MENU.filter(([k])=>S.rol!=='bolge'||['ozet','bayiler','projeler','siparisler','ziyaret'].includes(k));
  let [ad,p]=S.sayfa.split(':');
  if(ad==='bayi' && !liste().some(b=>b.i===+p)) ad=S.sayfa='bayiler';
  if(ad!=='bayi' && !nav.some(([k])=>ad===k)) ad=S.sayfa='ozet';
  ana.innerHTML=`<p class="not-alt">Webizmo'nun Kale'ye sunduğu prototip, örnek veri.</p>`+E[ad](p);
  $$('table',ana).forEach(t=>{
    const baslik=[...t.rows[0].cells].map(c=>c.textContent);
    [...t.rows].slice(1).forEach(row=>[...row.cells].forEach((c,i)=>c.dataset.baslik=baslik[i]));
  });
  $('#menu').innerHTML=nav.map(([k,a])=>{
    const on=k===(ad==='bayi'?'bayiler':ad);
    return `<button class="${on?'on':''}" data-git="${k}" ${on?'aria-current="page"':''}>${ik(ikonlar[k])}${a}${k==='siparisler'&&bekleyen()?`<em>${bekleyen()}</em>`:''}${k==='projeler'&&talepBekleyen()?`<em>${talepBekleyen()}</em>`:''}</button>`;
  }).join('');
  if(odak){window.scrollTo(0,0);ana.focus({preventScroll:true});}
}
function bitisSor(id) {
  const x=urun(id), k=document.createElement('dialog');
  const adaylar=D.urunler.filter(u=>u.id!==id && u.grup===x.grup && !['kalkacak','gelecek'].includes(u.durum));
  k.innerHTML=`<h2>Üretim bitişini bildir</h2><p>${metin(x.ad)} · teşhirde ${teshirde(id)} mağaza (örnek bayi)</p>
    <form method="dialog" class="form"><label>Üretim bitiş tarihi<input type="date" name="tarih" value="2027-03-31" min="2026-12-14" required></label>
    <label>Yerine geçecek ürün<select name="yerine"><option value="">Öneri yok</option>${adaylar.map(u=>`<option value="${u.id}">${metin(u.ad)}</option>`).join('')}</select></label>
    <div><button class="btn" value="evet">Kaydet</button> <button class="btn ik2" value="" formnovalidate>Vazgeç</button></div></form>`;
  document.body.append(k);
  k.onclose=()=>{
    const f=k.querySelector('form'), tar=f.tarih.value, yerine=f.yerine.value;
    k.remove();
    if(k.returnValue!=='evet') return;
    const t=new Date(tar+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
    if(!yaz('kalkacak',{...oku('kalkacak',{}),[id]:{tarih:t,yerine}})) return toast(D.hata);
    ciz(); toast('Ürün durumu güncellendi.');
  };
  k.showModal();
}
function act(h) {
  const [a,b,c]=h.split(':');
  if(a==='temizle'){S.filtre='tum';S.arama='';return ciz();}
  if(a==='ozet'||a==='bolge'){
    if(a==='bolge' && S.rol!=='bolge') S.bolge=b;
    S.sipFiltre=b==='bekleyen'?b:'tum';
    S.filtre=b==='takip'?b:'tum';S.arama='';
    S.sayfa=b==='bekleyen'?'siparisler':'bayiler';return ciz(true);
  }
  if(a==='hatirlat'){
    const bayi=liste().find(x=>x.i===+b);
    if(!bayi) return;
    return sor('Teşhir hatırlatması',bayi.ad+' için uygulama içi kontrol hatırlatması oluşturulsun mu? Gerçek bildirim gönderilmez.','Hatırlatmayı kaydet',()=>{
      if(!yaz('hatirlat',{...oku('hatirlat',{}),[b]:true})) return toast(D.hata);
      ciz(); toast('Hatırlatma kaydedildi.');
    });
  }
  if(a==='zekle'){
    const bayi=$('#zbayi').value,tar=$('#ztarih').value,saat=$('#zsaat').value,konu=$('#zkonu').value.trim();
    if(!tar||!saat||!konu) return toast('Tarih, saat ve konuyu doldurun.');
    const l=D.ziyaretler();
    if(!yaz('ziyaret',[...l,{no:Math.max(0,...l.map(z=>z.no))+1,bayi,tarih:tar,saat,konu,durum:'bekliyor'}])) return toast(D.hata);
    ciz(); return toast('Ziyaret planlandı.');
  }
  if(a==='tcevap'){
    const [pid,no,karar]=[b,+c,h.split(':')[3]];
    const v=$(`#ver-${pid}-${no}`)?.value.trim(), not=$(`#cev-${pid}-${no}`).value.trim();
    if(karar==='onay' && v!==undefined && !/^([1-9]|[1-3]\d|40)$/.test(v)) return toast('İskontoyu 1 ile 40 arasında yazın.');
    const l=D.projeler(), p=l.find(x=>x.id===pid), t=p?.talepler.find(x=>x.no===no && x.durum==='bekliyor');
    if(!t) return ciz();
    t.durum=karar;
    if(karar==='onay'){
      if(t.tur==='Proje iskontosu'){ p.iskonto=+v; p.durum='takip'; t.verilen=+v; t.cevap=`Proje için %${v} iskonto tanımlandı.`+(not?' '+not:''); }
      else if(t.tur==='Ek iskonto'){ p.iskonto=(p.iskonto||0)+(+v); t.verilen=+v; t.cevap=`%${v} ek iskonto onaylandı, proje iskontosu %${p.iskonto}.`+(not?' '+not:''); }
      else t.cevap=not||'Onaylandı.';
    } else t.cevap=not||'Bu talep onaylanmadı.';
    if(!yaz('proje',l)) return toast(D.hata);
    ciz(); return toast('Cevap bayinin telefonuna gönderildi (örnek).');
  }
  if(S.rol==='bolge') return;
  if(a==='sablon'){
    const t=$('#sablon').value.trim();
    if(!t) return toast('Mesaj metnini yazın.');
    if(!yaz('sablon',t)) return toast(D.hata);
    return toast('Metin kaydedildi.');
  }
  if(a==='excel') return toast('Prototipte dosya yüklenmez.');
  if(a==='kalkacak') return bitisSor(b);
  if(a==='yayinla'){
    if(!S.taslak.baslik.trim()||!S.taslak.metin.trim()) return toast('Başlık ve metni doldurun.');
    return toast('Örnek duyuru hazır. Gerçek gönderim yapılmadı.');
  }
  if(a==='iade'){
    const s=tumSiparis().find(x=>x.canli && x.no===b && x.durum===0);
    if(!s || !D.kontrol(s.kalemler)) return ciz();
    return sor('Siparişi onaylamadan kapat',b+' için bayi yeni bir sipariş oluşturabilecek. '+D.kontrol(s.kalemler),'Düzeltme iste',()=>{
      D.yenile();
      const l=siparisler(), kayit=l.find(x=>x.no===b && x.durum===0);
      if(!kayit || !D.kontrol(kayit.kalemler)) return ciz();
      kayit.neden=D.kontrol(kayit.kalemler);kayit.durum=-1;
      if(!yaz('siparis',l)) return toast(D.hata);
      ciz();toast('Sipariş kapatıldı. Bayi gerekçeyi görebilir.');
    });
  }
  if(a==='ilerlet'){
    const s=tumSiparis().find(x=>x.canli&&x.no===b&&x.durum===+c);
    if(!s) return ciz();
    sor(ASAMA[s.durum+1]+' olarak işaretle',`${b} · ${s.magaza} · ${para(s.tutar)} (KDV hariç). ${s.ozet}`,s.durum?'Durumu kaydet':'Siparişi onayla',()=>{
      D.yenile();
      const l=siparisler(), kayit=l.find(x=>x.no===b);
      if(!kayit||kayit.durum!==+c){ciz();return toast('Sipariş durumu değişti. Liste yenilendi.');}
      if(!kayit.durum&&kayit.kalemler&&D.kontrol(kayit.kalemler)){ciz();return toast('Sipariş onaylanamadı. Stok ve ürün durumunu kontrol edin.');}
      kayit.durum++;
      if(!yaz('siparis',l)) return toast(D.hata);
      ciz();toast(b+' · '+ASAMA[kayit.durum]);
    });
  }
}
document.addEventListener('click',ev=>{
  const g=ev.target.closest('[data-git]'), c=ev.target.closest('[data-act]');
  if(g){S.sayfa=g.dataset.git;if(S.sayfa==='siparisler')S.sipFiltre='tum';return ciz(true);}
  if(c) act(c.dataset.act);
});
document.addEventListener('change',({target:t})=>{
  const k=t.dataset.degis;
  if(k==='yayin') { yaz('yayin',t.value); }
  else if(k==='rol') {
    S.rol=t.value; S.bolge=S.rol==='bolge'?'Akdeniz':'';
    S.arama='';S.filtre=S.sipFiltre='tum';
  } else if(['bolge','filtre','sipFiltre'].includes(k)) S[k]=t.value;
  else return;
  ciz();
});
document.addEventListener('input',({target:t})=>{
  if(t.id==='ara'){ S.arama=t.value; $('#sonuc').innerHTML=sonuc(); }
  const k=t.dataset.taslak;
  if(!k) return;
  S.taslak[k]=t.value;
  if(k==='baslik') $('#ob').textContent=t.value;
  if(k==='metin') $('#om').textContent=t.value;
});
window.addEventListener('storage',e=>{if(e.key?.startsWith('kb_')) ciz();});
window.addEventListener('pageshow',e=>{if(e.persisted)ciz();});
function hash(){
  S.sayfa=location.hash.slice(1)||'ozet';
  if(S.sayfa.startsWith('bayi:')&&S.rol!=='bolge') S.bolge='';
  ciz(true);
}
window.addEventListener('hashchange',hash);
hash();
})();
