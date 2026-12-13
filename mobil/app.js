(() => {
'use strict';
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const D = window.KB, ekr = $('#ekran'), sek = $('#sekme');
const { urun, alanlar, siparisler, oku, yaz, metin, ara, asamalar:ASAMA, sor } = D;
const para = n => n.toLocaleString('tr-TR') + ' ₺';
const S = {
  rol:'sahip', alan:'a1', sekme:'tum', sepet:{}, magaza:'m1', yigin:[], cur:['ana'],
  izin:{sahip:{sms:false,push:false,eposta:false},personel:{sms:false,push:false,eposta:false}}, gorus:null, yorum:'', gonderildi:false, miktar:'', arama:'', geriAl:null, dogum:'', kutlama:{bildirim:false,sms:false}
};
const sahip = () => S.rol === 'sahip';
const DURUM = { yayinda:['ok','Güncel'], yeni:['ok','Yeni'], azalan:['k','Stoğu azalıyor'], gelecek:['','Yakında'], kalkacak:['uy','Üretimden kalkacak'] };
const rozet = x => `<span class="rozet ${DURUM[x.durum][0]}">${DURUM[x.durum][1]}</span>`;
const yer = id => alanlar.find(p => p.a.id === id);
const yerler = id => alanlar.filter(p => p.a.urunler.includes(id));
const tumTeshir = m => m.alanlar.flatMap(a => a.urunler.map(urun));
const yuzde = t => t.length ? '%' + D.oran(t) : '—';
const kalkan = t => new Set(t.filter(x => x.durum === 'kalkacak').map(x => x.id)).size;
const sepetAdet = () => Object.keys(S.sepet).length;
const sepetDugme = () => sahip() ? `<button class="ib" data-git="sepet" aria-label="Sepet">${ik('siparis')}${sepetAdet() || ''}</button>` : '';
const toast = m => { const b = $('#bildirim'); b.textContent = m; b.classList.add('goster'); clearTimeout(toast.t); toast.t = setTimeout(() => b.classList.remove('goster'), 2700); };
const ust = (b, geri = true, sag = '') => `<div class="ust">${geri ? `<button class="ib" data-act="geri" aria-label="Geri">${ik('geri')}</button>` : ''}<h2>${b}</h2>${sag}</div>`;
const sayfa = (baslik,html,geri=true,sag='') => ust(baslik,geri,sag) + `<div class="sayfa">${html}</div>`;
const gorsel = x => x ? `<div class="gr"><img src="${x.gorsel}" alt=""></div>` : ik('kat');
const fiyat = x => x.firsat || x.alis;
const fiyatSatir = x => !sahip() ? '' : `<span class="alt">Alış ${x.firsat ? `<s>${para(x.alis)}</s> ` : ''}<strong>${para(fiyat(x))}</strong> / ${x.birim}</span>`;
const satir = (git,b,alt='',sol='',sag='') => `<button class="satir" data-git="${git}">${sol}<div><b>${b}</b>${alt}</div>${sag}${ik('ileri')}</button>`;
const alt = t => `<span class="alt">${t}</span>`;
const urunSatir = x => satir('urun:'+x.id,x.ad,alt(x.kod)+(x.tarih ? alt(x.tarih) : fiyatSatir(x))+(x.kalan!=null?alt('Kalan '+x.kalan+' '+x.birim):'')+rozet(x),gorsel(x));
const bos = (b,t='') => `<div class="bos"><b>${b}</b>${alt(t)}</div>`;
const dugme = (git,ad,ikincil=false) => `<button class="btn ${ikincil?'ik2':''}" data-git="${git}">${ad}</button>`;
const eylem = (is,ad,stil='btn') => `<button class="${stil}" data-act="${is}">${ad}</button>`;
const tablo = rows => `<table class="ozet">${rows.map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>`;
const duyurular = () => D.duyurular.filter(d=>sahip() || d.tip!=='iskonto');
const duyuruSatir = d => satir('duyuru:'+d.id,d.baslik,alt(d.kisa)+alt(d.tarih));
const rolSec = () => `<div class="rol"><button data-rol="sahip">Bayi yöneticisi</button><button data-rol="personel">Mağaza personeli</button></div>`;
const konum = ({m,a}) => `<p class="kucukyazi">${m.ad}</p><h3 class="konum">${a.ad}</h3>`;
function geriAlDugme(id) {
  return S.geriAl?.id===id ? `<div class="kayit" role="status"><b>${S.geriAl.mesaj}</b>${eylem('geriAl','Geri al','link')}</div>` : '';
}
const E = {
  giris: () => `<div class="giris"><span data-m></span><h1>Kale Bayi</h1><p>Örnek hesabı seçip uygulamayı inceleyin. Gerçek giriş yapılmaz.</p>${rolSec()}${dugme('ana','Uygulamaya gir')}<p class="kucukyazi">Tali bayinin fiyat ve sipariş yetkisi Kale ile belirlenir. Muhasebe kullanıcısı yalnız sipariş ve aktarım dosyasını görür. Bu iki görünüm prototipte yoktur.</p></div>`,
  ana: () => {
    const t = D.magazalar.flatMap(tumTeshir), n = kalkan(t);
    return `<div class="ust"><div class="marka-satir"><span data-m></span><div><b>${D.bayi.ad}</b><small>${sahip()?'Bayi yöneticisi':'Mağaza personeli'} · ${D.bayi.sehir}</small></div></div>
    <button class="ib" data-git="profil" aria-label="Hesap ve bildirim tercihleri">${ik('kisi')}</button></div>
    <section class="durum"><h2>Teşhir güncelliği</h2><div class="yuzde">${yuzde(t)}</div>${D.magazalar.length} mağaza · ${alanlar.length} alan
    <div class="cubuk"><i style="width:${D.oran(t)||0}%"></i></div>${dugme('teshir',ik('qr')+'Teşhiri güncelle')}</section>
    <div class="sayfa">
    ${oku('hatirlat',{})[0]?'<p class="not">Bölge müdürünüz teşhiri kontrol etmenizi istiyor.</p>':''}
    ${n ? `<button class="uyari" data-git="kalkacaklar">${ik('uyari')}<div><b>${n} ürün üretimden kalkacak</b>${alt('Etkilenen alanları gör')}</div>${ik('ileri')}</button>` : `<p class="not ok">${t.length?'Teşhirde üretimden kalkacak ürün yok.':'Henüz teşhir ürünü yok.'}</p>`}
    <section class="blok"><h3>Ürün haberleri</h3>
    ${[['azalan','Stoğu azalanlar','kutu'],['yeni','Yeni ürünler','yeni'],['gelecek','Yakında','zaman']].map(([d,a,i])=>satir('urunler:'+d,a,'',ik(i),D.urunler.filter(x=>x.durum===d).length)).join('')}</section>
    <section class="blok"><h3>Mağazam</h3>${satir('plan:m1','Mağaza planı','',ik('magaza'))}${sahip()?satir('ekip','Satış ekibi','',ik('grup'),D.ekip().length):''}${satir('ziyaretler','Ziyaret takvimi',alt(D.ziyaretler().filter(z=>z.bayi===D.bayi.ad&&z.durum==='bekliyor').length?'Teyit bekleyen ziyaret var':''),ik('zaman'))}</section>
    <section class="blok"><h3>${ik('duyuru')} Kale’den duyurular</h3>${duyurular().slice(0,2).map(duyuruSatir).join('')}</section></div>`;
  },
  plan: (id=S.magaza) => {
    const m=D.magazalar.find(x=>x.id===id) || D.magazalar[0];
    const kutu=[[12,12,150,120],[168,12,150,120],[12,190,200,96],[218,190,100,96]];
    return sayfa('Mağaza planı',`<p class="kucukyazi">${m.ad} · ${m.m2.toLocaleString('tr-TR')} m² · Örnek kroki</p>
    <svg class="plan" viewBox="0 0 330 300" role="group" aria-label="${m.ad} örnek planı"><rect x="3" y="3" width="324" height="294" rx="4" class="duvar"/>
    ${m.alanlar.map((a,i)=>{const [x,y,w,h]=kutu[i%4], n=kalkan(a.urunler.map(urun));
      return `<g data-git="alan:${a.id}" role="button" tabindex="0" aria-label="${a.ad}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="${n?'alan-uy':'alan-ok'}"/><text x="${x+w/2}" y="${y+h/2+2}" text-anchor="middle" class="no">${i+1}</text><text x="${x+w/2}" y="${y+h/2+22}" text-anchor="middle">${a.urunler.length} ürün</text></g>`;}).join('')}
    <text x="165" y="168" text-anchor="middle">Giriş ve karşılama</text></svg>
    ${m.alanlar.map((a,i)=>satir('alan:'+a.id,(i+1)+'. '+a.ad,kalkan(a.urunler.map(urun))?'<span class="rozet uy">Kalkacak ürün var</span>':alt('Güncel'))).join('')}
    ${eylem('planyukle','Plan görselini yükle','btn ik2')}<p class="not">Bayi kendi plan görselini yükler ve üzerinde teşhir alanlarını işaretler.</p>`);
  },
  ekip: () => !sahip() ? E.ana() : sayfa('Satış ekibi',`<p>Ekibinizi ekleyin. Her çalışan davetten sonra bilgisini kendi telefonundan girer.</p>
    ${D.ekip().map(k=>`<div class="satir">${ik('kisi')}<div><b>${metin(k.ad)}</b>${alt(metin(k.gorev))}<span class="rozet ${k.durum==='davet'?'uy':'ok'}">${k.durum==='davet'?'Davet gönderildi':'Katıldı'}</span></div></div>`).join('')}
    <h3>Çalışan ekle</h3><label class="alan"><span>Ad soyad</span><input id="kad" autocomplete="off" placeholder="Örn. Örnek Satış Temsilcisi 5"></label>
    <label class="alan"><span>Görev</span><input id="kgorev" autocomplete="off" placeholder="Showroom satış"></label>
    <label class="alan"><span>Cep telefonu</span><input id="ktel" type="tel" autocomplete="off" placeholder="05xx xxx xx xx"></label>
    <p class="hata" role="alert" id="hata"></p>${eylem('davetet','Davet gönder')}
    ${dugme('davet','Çalışanın göreceği ekran',true)}
    <p class="not">Davet SMS ile gider; numara yalnız davet ve giriş için kullanılır. Doğum gününü ve kutlama tercihini bayi görmez. Prototipte davet gönderilmez.</p>`),
  davet: () => sayfa('Ekibe katılım',`<p class="not uy">Önizleme: bu ekranı yalnız çalışan kendi telefonunda görür.</p>
    <p><b>${D.bayi.ad}</b> sizi satış ekibine ekledi.</p>
    <p class="not">Aşağıdakiler isteğe bağlıdır. Boş bırakmanız işinizi ya da uygulamayı kullanmanızı etkilemez.</p>
    <button class="link" data-git="aydinlatma">KVKK aydınlatma metni</button>
    <label class="alan"><span>Doğum gününüz (gün ve ay, yıl istenmez)</span><input disabled placeholder="Gün / ay"></label>
    ${['Özel günümde uygulama bildirimi gelsin','Özel günümde SMS de gelsin'].map(a=>`<div class="onay"><i></i><div><b>${a}</b><span>Kapalı</span></div></div>`).join('')}
    <h3>Gelecek mesaj</h3><div class="mesaj"><b>Kale</b><p>${metin(D.sablon())}</p></div>
    <p class="kucukyazi">Onayınızı Hesabım &gt; Kutlama tercihleri’nden geri alabilirsiniz. Bayiniz tercihinizi görmez.</p>`),
  ziyaretler: () => {
    const l=D.ziyaretler().filter(z=>z.bayi===D.bayi.ad);
    return sayfa('Ziyaret takvimi',l.map(z=>`<section class="ziyaret"><b>${D.gun(z.tarih)}, ${z.saat}</b>${alt('Bölge müdürü ziyareti')}<p>${metin(z.konu)}</p><span class="rozet ${D.ZDURUM[z.durum][0]}">${D.ZDURUM[z.durum][1]}</span>
      ${z.durum==='bekliyor'&&sahip()?eylem('ziyaret:'+z.no+':teyit','Uygun, teyit et')+eylem('ziyaret:'+z.no+':ertele','Başka gün iste','link'):''}</section>`).join('')||bos('Planlı ziyaret yok','Bölge müdürünüz planladığında burada görünür.'));
  },
  teshir: () => sayfa('Teşhirlerim',`<p>Güncellemek istediğiniz alanı seçin.</p>
    ${D.magazalar.map(m=>`<section class="blok"><h3>${m.ad}</h3>${alt('Son onay '+m.onay+' · '+yuzde(tumTeshir(m))+' güncel')}
    ${m.alanlar.map(alanSatir).join('')}${satir('magaza:'+m.id,'Mağazayı kontrol et')}</section>`).join('')}
    <p class="not">Güncellik, teşhirdeki ürünlerden üretimden kalkmayacak olanların oranıdır. Mağaza onayı kontrol tarihini yeniler.</p>`,false),
  magaza: id => {
    const m=D.magazalar.find(x=>x.id===id);
    if(!m) return E.teshir();
    const t=tumTeshir(m);
    return sayfa(m.ad,`<p class="kucukyazi">${m.m2.toLocaleString('tr-TR')} m² · Son onay ${m.onay}</p>
      ${dugme('plan:'+id,ik('magaza')+'Mağaza planını aç',true)}<h3>Teşhir alanları</h3>${m.alanlar.map(alanSatir).join('')}
      ${kalkan(t)?`<p class="not uy">${kalkan(t)} ürün üretimden kalkacak. Kontrolü onaylasanız da uyarı görünür.</p>`:''}
      ${t.length?eylem('onayla:'+id,'Mağaza teşhirini kontrol ettim'):bos('Teşhir boş','Ürün eklemek için bir alan seçin.')}`);
  },
  alan: id => {
    if(!yer(id)) return E.teshir();
    S.alan=id;
    const {m,a}=yer(id);
    return sayfa('Teşhir alanı',konum({m,a})+dugme('karekod:'+id,ik('qr')+'Karekodla veya arayarak ekle')+geriAlDugme(id)+
      `<h3>Ürünler (${a.urunler.length})</h3>`+(a.urunler.map(uid=>{
        const x=urun(uid);
        return `<div class="kalem">${satir('urun:'+uid+':'+id+':'+uid,x.ad,alt(x.kod)+rozet(x),gorsel(x))}
          <div class="islem">${dugme('karekod:'+id+':'+uid,'Değiştir',true)}${eylem('kaldir:'+id+':'+uid,'Bu ürün kaldırıldı','link')}</div></div>`;
      }).join('') || bos('Bu alanda ürün yok','Yukarıdan karekod okutun veya ürün arayın.'))+
      dugme('magaza:'+m.id,'Mağaza kontrolüne dön',true)+eylem('foto','Alanın fotoğrafını ekle','link'));
  },
  karekod: (id=S.alan,eski) => {
    if(!yer(id)) return E.teshir();
    const {a}=yer(id);
    if(eski && !a.urunler.includes(eski)) return E.alan(id);
    S.alan=id;
    return sayfa(eski?'Ürünü değiştir':'Ürün ekle',konum(yer(id))+
      (eski?`<p class="not">${urun(eski).ad} yerine sergilediğiniz ürünü seçin.</p>`:'')+
      `<div class="qr">${ik('qr')}<div><b>Ürün etiketini okutun</b>${alt('Kamera yerine örnek etiket kullanılır.')}</div></div>
      ${eylem('okut','Örnek etiketi okut')}
      <label class="alan"><span>Ürün adı veya koduyla ara</span><input type="search" id="ara" placeholder="Örn. ÖRN-K-401" value="${metin(S.arama)}"></label><div id="sonuc">${sonuclar(a)}</div>`);
  },
  eslesme: (uid,id,eski) => {
    const x=urun(uid), a=yer(id)?.a;
    if(!x || !a) return E.teshir();
    const sorun=engel(a,x);
    return sayfa('Etiket sonucu',konum(yer(id))+`<div class="buyuk"><img src="${x.gorsel}" alt=""></div><h3>${x.ad}</h3>${alt(x.kod)}`+
      (sorun?`<p class="not uy">${sorun}</p>`:eylem(`ekle:${id}:${uid}:${eski||''}`,eski?'Değişikliği onayla':'Bu alana ekle'))+eylem('geri','Başka ürün ara','btn ik2'));
  },
  urun: (id,alan) => {
    const x=urun(id);
    if(!x) return E.urunler();
    const yerListesi=yerler(id), secili=yerListesi.find(p=>p.a.id===alan);
    const kalkacak=x.durum==='kalkacak', gelecek=x.durum==='gelecek';
    const satirlar=[];
    if(sahip()) satirlar.push(['Bayi alış fiyatı',para(fiyat(x))+' / '+x.birim]);
    if(x.kalan!=null) satirlar.push(['Kalan stok',x.kalan+' '+x.birim]);
    satirlar.push(['Teşhirde',new Set(yerListesi.map(p=>p.m.id)).size+' mağaza']);
    return sayfa(x.grup,`<div class="buyuk"><img src="${x.gorsel}" alt=""></div>
      ${rozet(x)}<h3 class="konum">${x.ad}</h3>${alt(x.kod)}
      ${kalkacak ? `<p class="not uy">Üretim bitişi <b>${x.tarih}</b>. ${yerListesi.length?'Ürün hâlâ sergileniyorsa kaydı koruyun.':'Ürün teşhirinizde yok.'}</p>`:''}
      ${gelecek?`<p class="not">Sevke başlama tarihi ${x.tarih}.</p>`:''}
      ${secili ? alanIslem(secili,x) : kalkacak ? yerListesi.map(p=>alanIslem(p,x)).join('') : ''}
      ${tablo(satirlar)}
      ${sahip() && !gelecek && !kalkacak ? (x.kalan===0?bos('Stok kalmadı')+dugme('urunler:azalan','Diğer ürünleri gör',true):dugme('adet:'+id,'Sipariş miktarını seç')):''}
      ${!sahip()?'<p class="not">Alış fiyatı ve sipariş yalnız bayi yöneticisine görünür.</p>':''}
      ${kalkacak ? dugme('kalkacaklar','Tüm uyarıları gör',true):''}`,true,sepetDugme());
  },
  kalkacaklar: () => {
    const l=D.urunler.filter(x=>x.durum==='kalkacak' && yerler(x.id).length);
    return sayfa('Üretimden kalkacaklar', (l.length?l.map(x=>`<section class="blok">${satir('urun:'+x.id,x.ad,alt(x.tarih),gorsel(x))}
      ${yerler(x.id).map(p=>alanIslem(p,x)).join('')}</section>`).join(''):bos('Teşhir uyarısı yok','Teşhirinizde üretimden kalkacak ürün yok.'))+
      dugme('urunler:kalkacak','Katalogdaki tüm kalkacak ürünler',true));
  },
  urunler: d => {
    const liste=[['tum','Tüm ürünler'],['azalan','Stoğu azalanlar'],['yeni','Yeni ürünler'],['gelecek','Yakında'],['kalkacak','Üretimden kalkacaklar']];
    S.sekme=liste.some(([k])=>k===d)?d:'tum';
    const l=D.urunler.filter(x=>S.sekme==='tum'||x.durum===S.sekme);
    return sayfa('Ürünler',`<label class="alan"><span>Ürün durumu</span><select id="filtre">${liste.map(([k,a])=>`<option value="${k}" ${k===S.sekme?'selected':''}>${a}</option>`).join('')}</select></label>
    ${d==='azalan'?`<p class="not">Liste bütün yetkili bayilere aynı anda açılır. Bu örnek liste 7 Aralık Pazartesi 09.00’da açıldı. Sıra gönderim saatine göre tutulur; ayırma süresi ve bayi başı üst sınırı Kale belirler.</p>`:''}
    ${d==='kalkacak'?dugme('kalkacaklar','Teşhirdeki alanları gör',true):''}
    ${l.map(urunSatir).join('') || bos('Bu grupta ürün yok')+dugme('urunler','Tüm ürünler',true)}`,false,sepetDugme());
  },
  adet: id => {
    const x=urun(id);
    if(!x || ['gelecek','kalkacak'].includes(x.durum) || x.kalan===0) return E.urun(id);
    if(S.miktar===null) S.miktar=String(S.sepet[id] || 1);
    return sayfa('Sipariş miktarı',`<div class="satir">${gorsel(x)}<div><b>${x.ad}</b>${fiyatSatir(x)}${x.kalan!=null?alt('Kalan '+x.kalan+' '+x.birim):''}</div></div>
    <div class="adet"><button data-act="adet:-1" aria-label="Azalt">−</button>
    <input id="miktar" aria-label="Miktar" aria-describedby="hata" inputmode="numeric" value="${metin(S.miktar)}">${x.birim}
    <button data-act="adet:1" aria-label="Artır">+</button></div>
    <p class="hata" role="alert" id="hata"></p>
    ${tablo([['Ara toplam, KDV hariç','<span id="tutar"></span>']])}
    ${eylem('sepete',S.sepet[id]?'Miktarı güncelle':'Sepete ekle')}${eylem('geri','Vazgeç','btn ik2')}`);
  },
  sepet: () => {
    const ids=Object.keys(S.sepet);
    if(!ids.length) return sayfa('Sepet',bos('Sepetiniz boş','Ürün seçip miktarını belirleyin.')+dugme('urunler','Ürünlere git'));
    const sorun=D.kontrol(S.sepet);
    return sayfa('Sepet',`${ids.map(i=>`<div class="kalem"><div class="satir">${gorsel(urun(i))}<div><b>${urun(i).ad}</b>${alt(S.sepet[i]+' '+urun(i).birim+' × '+para(fiyat(urun(i))))}<strong>${para(S.sepet[i]*fiyat(urun(i)))}</strong></div></div>
    <div class="islem">${dugme('adet:'+i,'Düzenle',true)}${eylem('cikar:'+i,'Sepetten çıkar','link')}</div></div>`).join('')}
    ${dugme('urunler','Başka ürün ekle',true)}
    <label class="alan"><span>Teslimat mağazası</span><select id="teslim">${D.magazalar.map(m=>`<option value="${m.id}" ${S.magaza===m.id?'selected':''}>${m.ad}</option>`).join('')}</select></label>
    ${tablo([['Toplam, KDV hariç',para(toplam())],['Ödeme','Kale cari hesabınız, mevcut vade (DBS)']])}
    <p class="not">Uygulamada ödeme alınmaz ve limit sorgulanmaz. Sipariş Kale onayına gönderilir.</p>
    <p id="hata" class="hata" role="alert">${sorun}</p>
    ${sorun?'':eylem('gonder','Siparişi kontrol et')}`);
  },
  siparis: () => sayfa('Siparişlerim',(sepetAdet()?dugme('sepet',`Sepete git (${sepetAdet()})`):'')+
    (siparisler().map(s=>satir('takip:'+s.no,metin(s.no),alt(metin(s.ozet))+alt(para(s.tutar)+' · KDV hariç')+asama(s))).join('') ||
    bos('Henüz siparişiniz yok','Gönderdiğiniz siparişleri buradan takip edebilirsiniz.')+dugme('urunler:azalan','Stoğu azalan ürünler',true)),false,sepetDugme()),
  takip: no => {
    const s=siparisler().find(x=>x.no===no);
    if(!s) return E.siparis();
    const sorun=s.durum===0 && s.kalemler ? D.kontrol(s.kalemler) : '';
    const hata=s.durum===-1 ? metin(s.neden) : sorun;
    return sayfa(metin(s.no),`${hata?`<p class="not uy" role="alert"><b>${s.durum===-1?'Sipariş onaylanmadı.':'Onay için stok veya ürün durumu değişti.'}</b> ${hata}</p>
      ${s.durum===-1 ? eylem('yenile:'+metin(s.no),'Yeni sipariş için sepete al') : '<p class="not">Kale siparişi inceliyor. Sonuçlanana kadar tekrar göndermeyin.</p>'}`:
      `<p class="not ${s.durum===0?'uy':'ok'}"><b>${s.durum===0?'Sipariş alındı. Kale onayı bekleniyor.':ASAMA[s.durum]}</b></p>`}
    ${tablo([['İçerik',metin(s.ozet)],['Alış tutarı, KDV hariç',para(s.tutar)],['Teslimat',metin(s.magaza)]])}
    <ul class="zaman" ${s.durum<0?'hidden':''}>${ASAMA.map((a,i)=>`<li class="${i<=s.durum?'tamam':''}" ${i===s.durum?'aria-current="step"':''}><i></i>${a}</li>`).join('')}</ul>
    <p class="not">Durum Kale’nin girdiği bilgiye göre güncellenir. Cari kaydı, Kale sistem bağlantısı kurulunca kendiliğinden; o zamana kadar Kale ekibince işlenir.</p>
    ${dugme('siparis','Siparişlerime dön',true)}
    ${s.durum>0?eylem('aktar','Muhasebeye aktarım dosyası al (Logo)','link'):''}
    <a class="link" href="../panel/index.html#siparisler">Prototipte panelden incele</a>`);
  },
  duyurular: () => sayfa('Duyurular',duyurular().map(duyuruSatir).join('')+dugme('profil','Bildirim tercihleri',true),false),

  duyuru: id => { const d = duyurular().find(x => x.id === id); if(!d) return E.duyurular();
    return `${ust(d.tip === 'iskonto' ? 'Kampanya' : d.tip === 'gorus' ? 'Görüşünüz' : 'Duyuru')}<div class="sayfa"><span class="kucukyazi">${d.tarih}</span><h3 style="margin:4px 0 8px">${d.baslik}</h3><p>${d.metin}</p>
    ${d.tip === 'gorus' ? (S.gonderildi ? '<p class="not ok" style="margin-top:14px">Görüşünüz örnek olarak kaydedildi. Teşekkür ederiz.</p>' : `<h3>Sizce hangisi öne çıkmalı?</h3>
      ${[['parlak', 'Parlak mermer görünümü'], ['mat', 'Mat beton görünümü'], ['ahsap', 'Ahşap görünümü']].map(([k, a]) => `<button class="onay ${S.gorus === k ? 'on' : ''}" aria-pressed="${S.gorus === k}" data-act="gorus:${k}"><i>${S.gorus === k ? '✓' : ''}</i><div><b>${a}</b></div></button>`).join('')}
      <label class="alan"><span>Eklemek istediğiniz</span><textarea placeholder="Müşterileriniz ne soruyor?">${metin(S.yorum)}</textarea></label><button class="btn" data-act="gorusgonder">Görüşümü gönder</button>`) : ''}
    ${d.tip === 'iskonto' ? `<table class="ozet" style="margin-top:14px"><tr><td>Ek iskonto</td><td>%4</td></tr><tr><td>Geçerlilik</td><td>1 ile 31 Aralık 2026</td></tr><tr><td>Grup</td><td>Batarya</td></tr></table><button class="btn" data-git="urunler">Ürünlere bak</button>` : ''}
    ${d.tip === 'bilgi' ? '<button class="btn" style="margin-top:14px" data-git="kalkacaklar">Listeyi gör</button>' : ''}</div>`; },

  profil: () => `${ust('Hesap')}<div class="sayfa"><table class="ozet"><tr><td>Bayi</td><td>${D.bayi.ad}</td></tr><tr><td>Kullanıcı</td><td>${sahip() ? 'Bayi yöneticisi' : 'Mağaza personeli'}</td></tr><tr><td>Bölge müdürünüz</td><td>Örnek Bölge Müdürü</td></tr></table>
    ${rolSec()}<h3>Ticari ileti izinleri</h3><p class="kucukyazi" style="margin-bottom:8px">Her kanal ayrı ve varsayılan olarak kapalıdır. İzin kapalıyken kampanya size bildirilmez; uygulamayı açınca listede görürsünüz. Hangi iletinin izne bağlı olduğunu Kale hukuk birimi belirler.</p>
    ${[['push', 'Kampanya bildirimi'], ['sms', 'Kampanya SMS’i']].map(([k, a]) => `<button class="onay ${S.izin[S.rol][k] ? 'on' : ''}" aria-pressed="${S.izin[S.rol][k]}" data-act="izin:${k}"><i>${S.izin[S.rol][k] ? '✓' : ''}</i><div><b>${a}</b><span>${S.izin[S.rol][k] ? 'Açık (örnek)' : 'Kapalı'}</span></div></button>`).join('')}
    <h3>Kişisel veriler</h3><button class="satir" data-git="aydinlatma"><div><b>KVKK aydınlatma metni</b><span class="alt">Kale hukuk birimince hazırlanacak</span></div></button>
    <a class="link" href="../index.html">Prototip girişine dön</a><button class="btn ik2" data-git="giris">Çıkış yap</button></div>`,
  aydinlatma: () => sayfa('KVKK aydınlatma metni','<p>Bu prototipte gerçek kişisel veri istenmez. Aydınlatma metnini Kale hukuk birimi sağlayacaktır.</p><p class="not">Bu sayfayı açmak ticari ileti izni vermez. İYS kapsamındaki tercihler hesap ekranında her kanal için ayrı yönetilir.</p>'+eylem('geri','Geri dön'))
};
const asama = s => s.durum===-1 ? '<span class="rozet k">Onaylanmadı · Nedeni gör</span>' : `<span class="rozet ${s.durum?'ok':'uy'}">${ASAMA[s.durum]}</span>`;
const toplam = () => Object.entries(S.sepet).reduce((t,[id,n])=>t+fiyat(urun(id))*n,0);
function alanSatir(a) {
  const t=a.urunler.map(urun), n=kalkan(t);
  return satir('alan:'+a.id,a.ad,alt(t.length+' ürün')+(n?`<span class="rozet uy">${n} ürün kalkacak</span>`:''),gorsel(t[0]));
}
function alanIslem(p,x) {
  const o = x.yerine && urun(x.yerine);
  const oneri = o && !p.a.urunler.includes(o.id) ? `<div class="oneri">${gorsel(o)}<div><span class="alt">Kale’nin önerisi</span><b>${o.ad}</b></div></div>${eylem('ekle:'+p.a.id+':'+o.id+':'+x.id,'Bununla değiştir')}` : '';
  return `<div class="islem-alan">${konum(p)}${oneri}${dugme('karekod:'+p.a.id+':'+x.id,o?'Başka ürün seç':'Yerine ürün seç',true)}${eylem('kaldir:'+p.a.id+':'+x.id,'Bu ürün kaldırıldı','link')}</div>`;
}
function engel(a,x) {
  if (a.urunler.includes(x.id)) return 'Ürün zaten bu alanda.';
  return ['kalkacak','gelecek'].includes(x.durum)?DURUM[x.durum][1]+' · Eklenemez':'';
}
function sonuclar(a) {
  const l=D.urunler.filter(x=>ara(x.ad+x.kod+x.grup).includes(ara(S.arama)));
  return l.map(x=>{
    const sorun=engel(a,x);
    return sorun?`<div class="satir">${gorsel(x)}<div><b>${x.ad}</b>${alt(x.kod)}${alt(sorun)}</div></div>`:
      satir('eslesme:'+x.id+':'+a.id+':'+(S.cur[2]||''),x.ad,alt(x.kod),gorsel(x));
  }).join('') || bos('Ürün bulunamadı','Kodu kontrol edin veya adın bir kısmını yazın.')+eylem('temizle','Aramayı temizle','btn ik2');
}
function kaydet(id,liste,mesaj) {
  const {a,m}=yer(id);
  if(!yaz('alanlar',{...oku('alanlar',{}),[id]:liste})) return toast(D.hata);
  S.geriAl=mesaj ? {id,once:a.urunler,sonra:liste,mesaj} : null;
  S.yigin=[['teshir'],['magaza',m.id]];
  S.cur=['alan',id]; ciz();
}
function miktarKontrol() {
  const id=S.cur[1], n=Number(S.miktar);
  const hata=/^\d+$/.test(S.miktar)?D.kontrol({[id]:n}):'Miktarı tam sayı olarak girin.';
  $('#hata').textContent=hata;
  $('#miktar').setAttribute('aria-invalid',!!hata);
  $('#tutar').textContent=hata?'—':para(n*fiyat(urun(id)));
  $('[data-act="sepete"]').disabled=!!hata;
  return !hata;
}
const SEKMELER = [['ana','Ana sayfa','ana'],['teshir','Teşhir','magaza'],['urunler','Ürünler','kutu'],['duyurular','Duyurular','duyuru'],['siparis','Sipariş','siparis']];
const KOK = {magaza:'teshir',alan:'teshir',karekod:'teshir',eslesme:'teshir',duyuru:'duyurular',urun:'urunler',kalkacaklar:'urunler',adet:'urunler',sepet:'siparis',takip:'siparis',profil:'ana',aydinlatma:'ana',plan:'teshir',ekip:'ana',davet:'ana',ziyaretler:'ana'};
function ciz(yukari=true) {
  D.yenile();
  if(!sahip() && ['siparis','sepet','adet','takip'].includes(S.cur[0])) S.cur=['ana'];
  const [ad,...p]=S.cur, y=ekr.scrollTop;
  ekr.innerHTML=E[ad](...p);
  $$('[data-m]',ekr).forEach(x=>x.outerHTML=window.markaHtml());
  if($('#miktar')) miktarKontrol();
  const k=KOK[ad] || ad;
  sek.hidden=ad==='giris';
  sek.innerHTML=SEKMELER.filter(([id])=>sahip()||id!=='siparis').map(([id,a,i])=>
    `<button class="${id===k?'on':''}" data-git="${id}" ${id===k?'aria-current="page"':''}>${ik(i)}<span>${a}</span>${id==='siparis'&&sepetAdet()?`<em>${sepetAdet()}</em>`:''}</button>`).join('');
  $$('[data-rol]').forEach(b=>{b.classList.toggle('on',b.dataset.rol===S.rol);b.setAttribute('aria-pressed',b.dataset.rol===S.rol);});
  const aktif = ['profil','aydinlatma'].includes(ad)?'profil':
    ['plan','ekip','davet','ziyaretler'].includes(ad)?(ad==='davet'?'ekip':ad):
    ad==='kalkacaklar'||(ad==='urun'&&urun(p[0])?.durum==='kalkacak')||p[0]==='kalkacak'?'kalkacak':
    {ana:'ana',teshir:'teshir',duyurular:'duyuru',siparis:'firsat',urunler:'firsat'}[k];
  $$('[data-tur]').forEach(b=>b.classList.toggle('on',b.dataset.tur===aktif));
  ekr.scrollTop=yukari?0:y;
  if(yukari) ekr.focus({preventScroll:true});
}
function git(h) {
  const p=h.split(':'), ad=p[0];
  if(SEKMELER.some(x=>x[0]===ad)) S.yigin=[];
  else if(S.cur[0]!==ad) S.yigin.push(S.cur);
  if(ad==='karekod') S.arama='';
  if(ad==='adet') S.miktar=null;
  S.cur=p; ciz();
}
function siparisGonder() {
  D.yenile();
  const sorun=D.kontrol(S.sepet);
  if(sorun || !sepetAdet()) return ciz();
  const l=siparisler(), magaza=D.magazalar.find(m=>m.id===S.magaza).ad;
  const no='KB-'+(Math.max(2610,...l.map(s=>Number(s.no.slice(3))||0))+1);
  const ozet=Object.entries(S.sepet).map(([i,n])=>`${n} ${urun(i).birim} ${urun(i).ad}`).join(', ');
  l.unshift({no,ozet,kalemler:S.sepet,tutar:toplam(),magaza,bayi:D.bayi.ad,durum:0});
  if(!yaz('siparis',l)) { $('#hata').textContent=D.hata; return; }
  S.sepet={}; S.yigin=[['siparis']]; S.cur=['takip',no]; ciz();
}
function act(h) {
  const [a,b,c,d]=h.split(':');
  if(a==='geri') {S.cur=S.yigin.pop()||['ana'];return ciz();}
  if(a==='onayla') return sor('Mağaza kontrolünü tamamla',D.magazalar.find(m=>m.id===b).ad+' için son kontrol tarihi yenilenecek.','Kontrolü onayla',()=>{
    if(!yaz('onay',{...oku('onay',{}),[b]:new Date().toLocaleDateString('tr-TR')})) return toast(D.hata);
    const hat=oku('hatirlat',{}); delete hat[0]; yaz('hatirlat',hat);
    git('teshir'); toast('Mağaza kontrolü kaydedildi.');
  });
  if(a==='okut') {
    const al=yer(S.alan).a, grup=al.urunler.map(id=>urun(id).grup);
    const x=D.urunler.find(u=>grup.includes(u.grup) && !engel(al,u)) || D.urunler.find(u=>!engel(al,u));
    return git('eslesme:'+x.id+':'+S.alan+':'+(S.cur[2]||''));
  }
  if(a==='temizle') {S.arama='';return ciz();}
  if(a==='ekle'||a==='kaldir') {
    D.yenile();
    const alan=yer(b).a, eski=a==='kaldir'?c:d;
    if(eski && !alan.urunler.includes(eski)) return ciz();
    if(a==='ekle' && engel(alan,urun(c))) return ciz();
    const liste=alan.urunler.slice();
    if(eski) liste.splice(liste.indexOf(eski),1,...(a==='ekle'?[c]:[]));
    else liste.push(c);
    return kaydet(b,liste,a==='kaldir'?'Ürün kaldırıldı.':eski?'Ürün değiştirildi.':'Ürün eklendi.');
  }
  if(a==='geriAl' && S.geriAl) {
    const {id,once,sonra}=S.geriAl;
    D.yenile();
    if(yer(id).a.urunler.join()!==sonra.join()) return toast('Alan başka bir ekranda değişti. Tekrar kontrol edin.');
    return kaydet(id,once);
  }
  if(a==='planyukle') return toast('Prototipte dosya yüklenmez.');
  if(a==='davetet') {
    const ad=$('#kad').value.trim(), gorev=$('#kgorev').value.trim();
    if(!ad||!gorev||!$('#ktel').value.trim()) { $('#hata').textContent='Ad soyad, görev ve telefonu yazın.'; return; }
    if(!yaz('ekip',[...D.ekip(),{ad,gorev,durum:'davet'}])) return toast(D.hata);
    ciz(false); return toast('Davet örnek olarak kaydedildi.');
  }
  if(a==='kutlama') { S.kutlama[b]=!S.kutlama[b]; return ciz(false); }
  if(a==='katil') return toast(S.kutlama.bildirim||S.kutlama.sms?'Onayınız örnek olarak kaydedildi.':'Kaydedildi. Kutlama mesajı gönderilmeyecek.');
  if(a==='ziyaret') {
    const l=D.ziyaretler().map(z=>z.no===+b?{...z,durum:c}:z);
    if(!yaz('ziyaret',l)) return toast(D.hata);
    ciz(false); return toast(c==='teyit'?'Ziyaret teyit edildi.':'Bölge müdürüne iletildi.');
  }
  if(a==='foto') return toast('Prototipte kamera açılmaz.');
  if(a==='adet') {
    S.miktar=String(Math.max(1,(Number(S.miktar)||0)+Number(b)));
    $('#miktar').value=S.miktar; return miktarKontrol();
  }
  if(a==='sepete' && miktarKontrol()) {
    S.sepet[S.cur[1]]=Number(S.miktar);
    S.yigin=S.yigin.filter(([ad])=>ad!=='sepet'); S.cur=['sepet'];return ciz();
  }
  if(a==='cikar') {delete S.sepet[b];return ciz(false);}
  if(a==='yenile') {
    const s=siparisler().find(x=>x.no===b && x.durum===-1);
    if(!s) return ciz();
    const aktar=()=>{
      S.sepet={...s.kalemler};
      S.magaza=D.magazalar.find(m=>m.ad===s.magaza)?.id||'m1';
      git('sepet');
    };
    return sepetAdet()?sor('Sepeti değiştir','Mevcut sepetin yerini bu siparişin kalemleri alacak.','Sepeti değiştir',aktar):aktar();
  }
  if(a==='gonder') return sor('Siparişi onaya gönder',`${D.magazalar.find(m=>m.id===S.magaza).ad} · ${sepetAdet()} kalem · ${para(toplam())} (KDV hariç). Ödeme alınmaz.`, 'Siparişi gönder',siparisGonder);
  if(a==='aktar') return toast('Prototipte dosya üretilmez.');
  if(a==='gorus') {S.gorus=b;return ciz(false);}
  if(a==='gorusgonder') {if(!S.gorus) return toast('Önce bir seçenek işaretleyin.');S.gonderildi=true;return ciz(false);}
  if(a==='izin') {const i=S.izin[S.rol];i[b]=!i[b];ciz(false);$('[data-act="izin:'+b+'"]').focus({preventScroll:true});}
}
document.addEventListener('input',({target:t})=>{
  if(t.id==='miktar') {S.miktar=t.value.trim();miktarKontrol();}
  if(t.id==='dogum') S.dogum=t.value;
  if(t.id==='ara') {S.arama=t.value;$('#sonuc').innerHTML=sonuclar(yer(S.alan).a);}
  if(t.tagName==='TEXTAREA') S.yorum=t.value;
});
document.addEventListener('change',({target:t})=>{
  if(t.id==='teslim') S.magaza=t.value;
  if(t.id==='filtre') git('urunler:'+t.value);
});
document.addEventListener('click',ev=>{
  if(ev.target.closest('a[href*="panel/"]') && S.cur[0]==='takip') {
    history.replaceState(null,'','#'+S.cur.join(':'));
    return;
  }
  const el=ev.target.closest('button, g[data-git]');
  if(!el) return;
  const {git:g,act:a,tur:t,rol:r}=el.dataset;
  if(g) git(g);
  if(a) act(a);
  if(t) tur(t);
  if(r){ S.rol=r; S.yigin=[]; ciz(false); }
});
function tur(ad){
  S.yigin=[['ana']];
  S.cur={ana:['ana'],teshir:['magaza','m1'],kalkacak:['urun','v2','a1','v2'],duyuru:['duyuru','d1'],firsat:['urunler','azalan'],profil:['profil'],plan:['plan','m1'],ekip:['ekip'],ziyaretler:['ziyaretler']}[ad]||['ana'];
  if(ad==='teshir') S.yigin=[['teshir']];
  if(ad==='kalkacak') S.yigin=[['kalkacaklar']];
  ciz();
}
function hash() {
  const [a,...p]=location.hash.slice(1).split(':');
  S.yigin=[['ana']];
  S.miktar=null;S.arama='';
  if(a==='tur' && ['ana','teshir','kalkacak','duyuru','firsat','profil','plan','ekip','ziyaretler'].includes(p[0])) return tur(p[0]);
  if(a==='ornek-siparis' && sahip()) {
    const l=siparisler(),durum=ASAMA[+p[0]]?+p[0]:0;
    let s=l.find(x=>x.ornek);
    if(!s) {
      s={ornek:true,no:l.some(x=>x.no==='KB-2611')?'KB-2609':'KB-2611',ozet:'30 m² Örnek Duvar Karosu 40x80',tutar:9000,magaza:D.magazalar[0].ad,bayi:D.bayi.ad};
      l.unshift(s);
    }
    s.durum=durum;if(!yaz('siparis',l)) toast(D.hata);
    S.yigin=[['siparis']]; S.cur=['takip',s.no];
  } else if(a==='personel') {S.rol='personel';S.cur=['urun','s5'];}
  else {
    S.cur=Object.hasOwn(E,a) && p.every(v=>/^[a-zA-Z0-9-]*$/.test(v))?[a,...p]:['ana'];
    if(a==='takip') S.yigin=[['siparis']];
    if(a==='alan' && yer(p[0])) S.yigin=[['teshir'],['magaza',yer(p[0]).m.id]];
    if(a==='sepet' && !sepetAdet()) S.sepet={s5:30,b2:4};
  }
  ciz();
}
document.addEventListener('keydown',ev=>{
  const g=ev.target.closest('g[data-git]');
  if(g && (ev.key==='Enter'||ev.key===' ')) { ev.preventDefault(); git(g.dataset.git); }
});
window.addEventListener('hashchange',hash);
window.addEventListener('storage',e=>{if(e.key?.startsWith('kb_')) ciz(false);});
window.addEventListener('pageshow',e=>{if(e.persisted) ciz(false);});
hash();
})();
