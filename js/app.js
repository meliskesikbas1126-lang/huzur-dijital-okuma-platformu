/* Yeni Nesil Okuma – iki eser (Huzur, Sanat) için ortak uygulama mantığı */
{
  const $ = s => document.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const depo = on => ({
    get(k, d) { try { const v = localStorage.getItem(on + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(on + k, JSON.stringify(v)); } catch (e) {} }
  });
  const store = depo('huzur.'); // yazı boyu gibi ortak ayarlar eski anahtarlarla kalır

  /* ---------------- sayfa yönlendirme ---------------- */
  const GORUNUMLER = ['giris', 'yazar', 'donem', 'ozet', 'okuma', 'sanat-sair', 'sanat-hececiler', 'sanat-donem', 'sanat-nasil', 'sanat-okuma'];
  const BASLIK = { huzur: 'Huzur – Etkileşimli Okuma', sanat: 'Sanat – Etkileşimli Okuma', ana: 'Yeni Nesil Okuma – Etkileşimli Edebî Metinler' };
  const okuyucular = [];
  function goster() {
    const h = location.hash.replace('#', '');
    const g = GORUNUMLER.includes(h) ? h : 'giris';
    const eser = g === 'giris' ? 'ana' : g.startsWith('sanat') ? 'sanat' : 'huzur';
    document.body.dataset.gorunum = g;
    document.body.dataset.eser = eser;
    document.title = BASLIK[eser];
    $$('.sayfa').forEach(s => s.classList.toggle('acik', s.id === 's-' + g));
    $$('.menu a, .ust nav a').forEach(a => a.getAttribute('href') === '#' + g ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    okuyucular.forEach(o => { if (o.gorunum !== g) o.kapat(false); });
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', goster);
  /* Ana ekrana kurulan uygulama (PWA) her açılışta ana sayfayla başlar */
  try {
    if ((matchMedia('(display-mode: standalone)').matches || navigator.standalone) && location.hash && !sessionStorage.getItem('yno-acildi'))
      history.replaceState(null, '', location.pathname + location.search);
    sessionStorage.setItem('yno-acildi', '1');
  } catch (e) { }

  /* ---------------- şematik harita ---------------- */
  const YER = {
    kandilli: { x: 158, y: 212, ad: 'Kandilli', yon: 1 },
    libade: { x: 222, y: 298, ad: 'Libade', yon: 1 },
    camlica: { x: 236, y: 262, ad: 'Çamlıca', yon: 1 },
    uskudar: { x: 186, y: 286, ad: 'Üsküdar', yon: -1, sabit: 1 },
    rumelihisari: { x: 110, y: 182, ad: 'Rumelihisarı', yon: -1, sabit: 1 },
    anadoluhisari: { x: 154, y: 186, ad: 'Anadoluhisarı', yon: 1, sabit: 1 }
  };
  function harita(odak) {
    const L = [[128, 34], [136, 70], [126, 105], [134, 140], [120, 172], [108, 205], [116, 240], [100, 275], [84, 302]];
    const R = [[176, 34], [168, 70], [160, 105], [168, 140], [148, 172], [150, 205], [150, 240], [160, 275], [196, 302]];
    const bogaz = 'M' + L.concat(R.slice().reverse()).map(p => p.join(',')).join('L') + 'Z';
    const hepsi = odak === 'hepsi';
    const vurgu = id => hepsi ? ['kandilli', 'libade', 'camlica'].includes(id) : id === odak;
    const nokta = Object.entries(YER).map(([id, p]) => {
      const v = vurgu(id);
      if (!v && !p.sabit && !hepsi) return `<circle cx="${p.x}" cy="${p.y}" r="3" fill="#8b7f6a"/><text x="${p.x + 7}" y="${p.y + 4}" font-size="10" fill="#6e6455">${p.ad}</text>`;
      const tx = p.yon > 0 ? p.x + 9 : p.x - 9, anc = p.yon > 0 ? 'start' : 'end';
      return v
        ? `<circle cx="${p.x}" cy="${p.y}" r="11" fill="#d9b465" opacity=".35"/><circle cx="${p.x}" cy="${p.y}" r="5.5" fill="#b3263a" stroke="#fff" stroke-width="2"/><text x="${tx + p.yon * 4}" y="${p.y + 5}" text-anchor="${anc}" font-size="14" font-weight="700" fill="#0e2747" paint-order="stroke" stroke="#fbf3df" stroke-width="3">${p.ad}</text>`
        : `<circle cx="${p.x}" cy="${p.y}" r="2.6" fill="#6e6455"/><text x="${tx}" y="${p.y + 3.5}" text-anchor="${anc}" font-size="9.5" fill="#6e6455">${p.ad}</text>`;
    }).join('');
    const bogazVurgu = odak === 'bogaz' || hepsi;
    return `<svg viewBox="0 0 300 380" role="img" aria-label="İstanbul’un şematik haritası${odak && !hepsi ? ': ' + (YER[odak] ? YER[odak].ad : 'İstanbul Boğazı') + ' işaretli' : ''}">
      <rect width="300" height="380" fill="#f3e7c9"/>
      <path d="M0 0H300V36C250 46 200 30 150 38S50 46 0 36Z" fill="#9fb8d3"/>
      <path d="${bogaz}" fill="#9fb8d3" ${bogazVurgu ? 'stroke="#b88a2e" stroke-width="3"' : ''}/>
      <path d="M0 316C40 304 70 298 90 300L196 300C230 296 270 306 300 302V380H0Z" fill="#9fb8d3"/>
      <path d="M98 284L60 270L22 258L18 266L58 279L92 298Z" fill="#9fb8d3"/>
      <text x="150" y="22" text-anchor="middle" font-size="12" font-style="italic" fill="#24508a">Karadeniz</text>
      <text x="150" y="352" text-anchor="middle" font-size="12" font-style="italic" fill="#24508a">Marmara Denizi</text>
      <text x="26" y="250" font-size="9.5" font-style="italic" fill="#24508a">Haliç</text>
      <text x="142" y="128" text-anchor="middle" font-size="${bogazVurgu ? 13 : 10}" font-weight="${bogazVurgu ? 700 : 400}" font-style="italic" fill="#0e2747" transform="rotate(-80 142 128)">İstanbul Boğazı</text>
      <text x="52" y="120" text-anchor="middle" font-size="11" fill="#7a6f5e">Avrupa yakası</text>
      <text x="246" y="120" text-anchor="middle" font-size="11" fill="#7a6f5e">Anadolu yakası</text>
      <text x="44" y="296" text-anchor="middle" font-size="9.5" fill="#7a6f5e">Tarihî yarımada</text>
      ${hepsi ? '<path d="M222 298C200 320 186 300 186 288M236 262C250 240 220 214 160 212" stroke="#b3263a" stroke-width="1.6" stroke-dasharray="4 4" fill="none" opacity=".6"/>' : ''}
      ${nokta}
    </svg><p>Şematik harita, ölçeksizdir. Konumlar yaklaşıktır.</p>`;
  }

  /* ---------------- Mahur makamı dizisi (basitleştirilmiş) ---------------- */
  function dizi() {
    const P = [['Rast', 'sol'], ['Dügâh', 'la'], ['Bûselik', 'si'], ['Çârgâh', 'do'], ['Nevâ', 're'], ['Hüseynî', 'mi'], ['Mâhur', 'fa♯'], ['Gerdaniye', 'sol']];
    const g = P.map(([a, b], i) => {
      const x = 18 + i * 35, y = 176 - i * 17, ozel = i === 0 ? 'Karar' : i === 4 ? 'Güçlü' : i === 6 ? 'Makama adını veren perde' : '';
      const renk = i === 0 || i === 4 ? '#b3263a' : i === 6 ? '#a26a0c' : '#24508a';
      return `<rect x="${x}" y="${y}" width="30" height="${200 - y}" rx="4" fill="${renk}" opacity="${ozel ? .95 : .55}"/>
        <text x="${x + 15}" y="${y - 20}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2747">${a}</text>
        <text x="${x + 15}" y="${y - 8}" text-anchor="middle" font-size="9" fill="#6e6455">${b}</text>
        ${ozel ? `<text x="${x + 15}" y="214" text-anchor="middle" font-size="8.5" font-weight="700" fill="${renk}">${ozel === 'Makama adını veren perde' ? 'Mâhur' : ozel}</text>` : ''}`;
    }).join('');
    return `<svg viewBox="0 0 300 232" role="img" aria-label="Mahur makamının dizisi: Rast perdesinden Gerdaniye perdesine sekiz basamak">
      <rect width="300" height="232" fill="#fbf3df"/>
      <text x="10" y="18" font-size="12.5" font-weight="700" fill="#0e2747">Mahur makamının dizisi</text>
      <path d="M268 40C292 70 292 150 36 196" stroke="#b88a2e" stroke-width="1.6" fill="none" stroke-dasharray="4 3" marker-end="url(#ok)"/>
      <defs><marker id="ok" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#b88a2e"/></marker></defs>
      <text x="290" y="36" text-anchor="end" font-size="9" font-style="italic" fill="#8a6a1e">seyir: tizden pesteye iner</text>
      ${g}
    </svg><p>Basitleştirilmiş çizim. Türk musikisinde perdeler koma aralıklarıyla da ifade edilir; Mahur dizisi Batı müziğindeki Sol majör dizisine yakındır. Kırmızı: karar (Rast) ve güçlü (Nevâ).</p>`;
  }

  /* ---------------- Sanat: sen–biz karşıtlık tablosu ve ayrılan yollar ---------------- */
  const KARSIT = [
    ['1', 'bahçede açan çiçek', 'binbir bahar saklayan diyar'],
    ['2', 'kubbedeki ince mozaik, kırk asırlık mabet', 'duvardaki sülüs yazı, bir parça yeşil çini'],
    ['3', 'çiçekli sahnede beyaz kelebek (balerin)', 'toprağa diz vuran, dağ gibi zeybek'],
    ['4', 'fırtınayı andıran orkestra sesleri', 'ıstırap çekenlerin acıklı nefesleri'],
    ['5', 'yabancı bir şehirde kadın heykeli', 'köylünün kıvrılmayan beli'],
    ['6', '“Sana uğurlar olsun...”', 'Anadolu’nun yolunda türküler']
  ];
  const karsit = () => `<div class="karsit"><table><caption>Şiirde “sen” ve “biz”</caption>
      <thead><tr><th scope="col">Dörtlük</th><th scope="col" class="k-sen">Sen: güzelliği Batı’da arayan</th><th scope="col" class="k-biz">Biz: güzelliği Anadolu’da bulan</th></tr></thead>
      <tbody>${KARSIT.map(([n, a, b]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>
      <p>“Sen” çoğunlukla <b>bakar ve arar</b> (arar, gezersin, süzersin); “biz” <b>sarsılır ve duyar</b> (sarsar, heyecan verir, kımıldatır, duyarız).</p></div>`;
  const yol = () => `<div class="harita"><svg viewBox="0 0 300 220" role="img" aria-label="Bir noktadan iki ayrı yöne ayrılan iki yol: biri Batı’ya, biri Anadolu’ya">
      <rect width="300" height="220" fill="#fbf3df"/>
      <path d="M0 176C40 160 70 170 100 158S170 150 200 156 260 150 300 160V220H0Z" fill="#e3d0a6"/>
      <path d="M150 214C150 180 150 160 148 140" stroke="#8b7f6a" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M148 140C140 104 96 82 40 64" stroke="#2c63a8" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>
      <path d="M148 140C160 100 204 80 262 58" stroke="#b3263a" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>
      <path d="M150 214C150 180 150 160 148 140" stroke="#fbf3df" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
      <g fill="#b3263a" opacity=".8"><path d="M228 54l14-24 14 24z"/><path d="M248 58l12-20 12 20z"/></g>
      <g fill="#2c63a8" opacity=".8"><rect x="22" y="34" width="34" height="22"/><path d="M18 36l21-12 21 12z"/><rect x="26" y="40" width="4" height="16" fill="#fbf3df"/><rect x="36" y="40" width="4" height="16" fill="#fbf3df"/><rect x="46" y="40" width="4" height="16" fill="#fbf3df"/></g>
      <text x="40" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#2c63a8">Sen</text>
      <text x="40" y="98" text-anchor="middle" font-size="10" fill="#4a4337">Batı’nın sanatı</text>
      <text x="262" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#b3263a">Biz</text>
      <text x="262" y="94" text-anchor="middle" font-size="10" fill="#4a4337">Anadolu ve türküler</text>
      <text x="150" y="20" text-anchor="middle" font-size="11.5" font-style="italic" fill="#0e2747">“Sana uğurlar olsun... Ayrılıyor yolumuz!”</text>
      <circle cx="148" cy="140" r="6" fill="#d9b465" stroke="#0e2747" stroke-width="2"/>
      <text x="160" y="146" font-size="10" fill="#4a4337">ayrılık noktası</text>
    </svg><p>Temsilî çizim: Şiirin son dizesindeki ayrılık.</p></div>`;

  /* ---------------- ses oynatıcı ---------------- */
  const sure = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}` : '0:00';
  const sesHTML = m => `<div class="ses"><p class="ses-bas">${esc(m.baslik)}</p>
      <audio preload="metadata" src="${m.src}"></audio>
      <div class="ses-arac"><button type="button" class="ses-cal" aria-label="Çal">▶ Dinle</button><button type="button" class="ses-bastan" aria-label="Baştan çal">↺ Baştan</button>
        <input type="range" class="ses-ilerle" min="0" max="1000" value="0" step="1" aria-label="Kayıttaki konum"><span class="ses-sure">0:00</span></div>
      <p class="ses-not">${esc(m.aciklama)}</p><p class="lis">${esc(m.lisans)}</p></div>`;
  function sesBagla(kap) {
    $$('.ses', kap).forEach(s => {
      const a = s.querySelector('audio'), cal = s.querySelector('.ses-cal'), bas = s.querySelector('.ses-bastan'), r = s.querySelector('.ses-ilerle'), z = s.querySelector('.ses-sure');
      const yaz = () => { z.textContent = `${sure(a.currentTime)} / ${sure(a.duration)}`; if (a.duration) r.value = Math.round(a.currentTime / a.duration * 1000); };
      const dugme = () => { const c = !a.paused; cal.textContent = c ? '❚❚ Duraklat' : '▶ Dinle'; cal.setAttribute('aria-label', c ? 'Duraklat' : 'Çal'); s.classList.toggle('caliyor', c); };
      cal.onclick = () => { if (a.paused) { $$('audio').forEach(x => x !== a && x.pause()); a.play().catch(() => {}); } else a.pause(); };
      bas.onclick = () => { $$('audio').forEach(x => x !== a && x.pause()); a.currentTime = 0; a.play().catch(() => {}); };
      r.oninput = () => { if (a.duration) a.currentTime = r.value / 1000 * a.duration; };
      a.addEventListener('timeupdate', yaz); a.addEventListener('loadedmetadata', yaz);
      a.addEventListener('play', dugme); a.addEventListener('pause', dugme); a.addEventListener('ended', dugme);
      a.addEventListener('error', () => { s.classList.add('yok'); z.textContent = 'Ses dosyası yüklenemedi'; });
    });
  }
  const sesleriDurdur = kap => {
    $$('audio', kap).forEach(a => a.pause());
    $$('.video.oynuyor', kap).forEach(v => { const f = v.querySelector('iframe'); if (f) f.remove(); v.classList.remove('oynuyor'); }); // gömülü videoyu durdur
  };
  /* YouTube videosu: dokununca yüklenir (sayfa açılışını yavaşlatmaz, izlenmeden YouTube'a bağlanmaz) */
  const videoHTML = m => `<div class="video-kutu"><p class="ses-bas">${esc(m.baslik)}</p>
      <div class="video" data-yt="${esc(m.yt)}" data-baslik="${esc(m.baslik)}"><button type="button" class="video-oynat" aria-label="Videoyu oynat"><span>▶</span>Videoyu oynat</button></div>
      <p class="ses-not">${esc(m.aciklama)} <a href="https://www.youtube.com/watch?v=${esc(m.yt)}" target="_blank" rel="noopener">YouTube’da aç ↗</a></p></div>`;
  function videoBagla(kap) {
    $$('.video', kap).forEach(v => v.querySelector('.video-oynat').onclick = () => {
      $$('audio').forEach(a => a.pause());
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0`;
      f.title = (v.dataset.baslik || 'Video') + ' (YouTube videosu)';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      v.appendChild(f); v.classList.add('oynuyor');
    });
  }

  /* ---------------- okuyucu: her eser için bir tane ---------------- */
  const RENK = { altin: 'altinr', zamir: 'mor', bati: 'mavi', anadolu: 'kirmizi', sonuc: 'yesilkoyu' };
  function okuyucu(cfg) {
    const root = cfg.kok, K = cfg.kelimeler, G = cfg.gorseller, on = cfg.on || '';
    const byId = {}; K.forEach(k => { byId[k.id] = k; });
    const st = depo(cfg.depo);
    const panel = root.querySelector('.panel'), okuma = root.querySelector('.okuma');
    const kelimeler = $$('.w', root);
    const o = { gorunum: cfg.gorunum, kapat };
    let aktif = null;
    const goruldu = new Set(st.get('goruldu', []).filter(id => byId[id]));
    const B = cfg.basliklar || ['Anlamı', 'Metindeki kullanımı', 'Tarihsel ve kültürel arka plan'];

    function medyaHTML(m, k) {
      if (m.tur === 'kart') return `<div class="kart" role="img" aria-label="${esc(k.baslik)} kelimesinin Osmanlı harfleriyle yazılışı ve kökeni"><div class="osm" lang="ota">${m.osm}</div><div class="ok">${esc(m.okunus)}</div><div class="kok">${esc(m.koken)}</div><div class="not">Osmanlı Türkçesinde yazılışı</div></div>`;
      if (m.tur === 'dizi') return `<div class="harita">${dizi()}</div>`;
      if (m.tur === 'harita') return `<div class="harita">${harita(m.odak)}</div>`;
      if (m.tur === 'ses') return sesHTML(m);
      if (m.tur === 'video') return videoHTML(m);
      if (m.tur === 'karsit') return karsit();
      if (m.tur === 'yol') return yol();
      if (m.tur === 'zamir') return `<button type="button" class="zamir-goster" data-z="${m.hedef}" aria-pressed="false">Şiirde göster: “${m.hedef}” ile ilgili bütün sözcükler</button>`;
      const bilgi = G[m.src];
      if (!bilgi) return ''; // görsel dosyası projede yoksa gösterme
      return `<figure class="${bilgi.dik ? 'dik' : ''}"><img src="${m.src}" alt="${esc(m.alt)}" loading="lazy" onerror="this.parentNode.classList.add('yok')"><figcaption>${esc(bilgi.alt_yazi || m.alt_yazi)}<span class="lis">${esc(bilgi.lisans || '')}</span></figcaption></figure>`;
    }
    function zamirTemizle() {
      root.classList.remove('vurgu-sen', 'vurgu-biz');
    }
    function ac(id, odaklan) {
      const k = byId[id]; if (!k) return;
      sesleriDurdur(panel); zamirTemizle();
      aktif = id;
      const i = K.indexOf(k);
      panel.innerHTML = `
        <div class="panel-bas"><div><div class="tur">${esc(k.tur)}</div><h3>${esc(k.baslik)}</h3><div class="ifade">${cfg.metinde || 'Metinde'}: “${esc(k.ifade)}”</div></div>
          <button class="kapat" id="${on}kapat" aria-label="Açıklamayı kapat">×</button></div>
        <div class="panel-ic">
          <div class="medya">${k.medya.map(m => medyaHTML(m, k)).join('')}</div>
          <div class="blok"><h4>${(k.basliklar || B)[0]}</h4><p>${k.anlam}</p></div>
          <div class="blok"><h4>${(k.basliklar || B)[1]}</h4><p>${k.metin}</p></div>
          <div class="blok"><h4>${(k.basliklar || B)[2]}</h4><p>${k.arka}</p></div>
          <div class="dusun"><h4>Düşün</h4><p>${k.dusun}</p></div>
          <p class="kaynak">Kaynak: ${esc(k.kaynak)}</p>
          <div class="panel-nav"><button class="onceki" id="${on}onceki" ${i === 0 ? 'disabled' : ''}>‹ Önceki ifade</button><button class="sonraki" id="${on}sonraki" ${i === K.length - 1 ? 'disabled' : ''}>Sonraki ifade ›</button></div>
          <p class="kaynak" style="text-align:center">${i + 1} / ${K.length}</p>
        </div>`;
      panel.scrollTop = 0;
      okuma.classList.add('panelli');
      kelimeler.forEach(w => w.classList.toggle('aktif', w.dataset.id === id));
      goruldu.add(id); st.set('goruldu', [...goruldu]); ilerleme();
      panel.querySelector('.kapat').onclick = () => kapat(true);
      panel.querySelector('.onceki').onclick = () => gec(-1);
      panel.querySelector('.sonraki').onclick = () => gec(1);
      sesBagla(panel); videoBagla(panel);
      $$('.zamir-goster', panel).forEach(b => b.onclick = () => {
        const z = b.dataset.z, acik = !root.classList.contains('vurgu-' + z);
        zamirTemizle(); root.classList.toggle('vurgu-' + z, acik);
        $$('.zamir-goster', panel).forEach(x => x.setAttribute('aria-pressed', String(acik && x === b)));
        if (acik && innerWidth <= 900) kapat(false, true); // telefonda şiiri görmek için paneli indir
      });
      if (odaklan) panel.focus({ preventScroll: true });
    }
    function gec(d) {
      const i = K.findIndex(k => k.id === aktif) + d;
      if (i < 0 || i >= K.length) return;
      const id = K[i].id;
      const w = root.querySelector(`.w[data-id="${id}"]`);
      if (w && innerWidth > 900) w.scrollIntoView({ block: 'center', behavior: 'smooth' });
      ac(id);
    }
    function kapat(geriOdak, vurguKalsin) {
      sesleriDurdur(panel);
      if (!vurguKalsin) zamirTemizle();
      if (!okuma.classList.contains('panelli')) return;
      okuma.classList.remove('panelli');
      const w = root.querySelector(`.w[data-id="${aktif}"]`);
      kelimeler.forEach(x => x.classList.remove('aktif'));
      if (geriOdak && w) w.focus({ preventScroll: true });
      aktif = null;
    }
    function ilerleme() {
      root.querySelector('.sayac').textContent = goruldu.size;
      root.querySelector('.cubuk i').style.width = (goruldu.size / K.length * 100) + '%';
      kelimeler.forEach(w => w.classList.toggle('goruldu', goruldu.has(w.dataset.id)));
      root.querySelector('.tebrik').classList.toggle('var', goruldu.size === K.length);
    }

    /* metindeki ifadeleri etkileşimli yap */
    kelimeler.forEach(w => {
      const k = byId[w.dataset.id]; if (!k) return;
      w.dataset.renk = k.renk;
      w.setAttribute('role', 'button');
      w.setAttribute('tabindex', '0');
      w.setAttribute('aria-label', `${w.textContent}: açıklamayı aç`);
      w.addEventListener('click', () => ac(k.id));
      w.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ac(k.id, true); } });
    });
    root.querySelector('.perde').addEventListener('click', () => kapat(false));
    addEventListener('keydown', e => {
      if (document.body.dataset.gorunum !== cfg.gorunum || !aktif) return;
      if (e.key === 'Escape') kapat(true);
      else if (e.target.closest('input,textarea')) return;
      else if (e.key === 'ArrowRight') gec(1);
      else if (e.key === 'ArrowLeft') gec(-1);
    });

    /* bütüncül anlama: ifade çipleri */
    $$('.cipler', root).forEach(c => {
      c.innerHTML = c.dataset.grup.split(',').map(id => {
        const k = byId[id];
        return `<button class="cip" data-id="${id}" style="color:var(--${RENK[k.renk] || k.renk})">${esc(k[cfg.cip || 'ifade'])}</button>`;
      }).join('');
    });
    root.addEventListener('click', e => {
      const c = e.target.closest('.cip'); if (!c) return;
      const w = root.querySelector(`.w[data-id="${c.dataset.id}"]`);
      if (w) w.scrollIntoView({ block: 'center', behavior: 'smooth' });
      ac(c.dataset.id);
    });
    ilerleme();
    okuyucular.push(o);
    return o;
  }

  okuyucu({ kok: $('#s-okuma'), gorunum: 'okuma', kelimeler: window.HUZUR_KELIMELER || [], gorseller: window.HUZUR_GORSEL || {}, depo: 'huzur.', on: '' });
  okuyucu({ kok: $('#s-sanat-okuma'), gorunum: 'sanat-okuma', kelimeler: window.SANAT_KELIMELER || [], gorseller: window.SANAT_GORSEL || {}, depo: 'sanat.', on: 'sanat-',
    metinde: 'Şiirde', cip: 'baslik', basliklar: ['Anlamı', 'Şiirdeki bağlamı', 'Kültürel ve tarihsel arka plan'] });
  $('#genel-harita').innerHTML = harita('hepsi');
  $('#sanat-karsit').innerHTML = karsit();

  /* okuma araçları (iki eserde ortak: yazı boyu, tam ekran) */
  let boy = store.get('boy', 0);
  const boyUygula = () => { if (boy) document.documentElement.style.setProperty('--metin', boy + 'px'); else document.documentElement.style.removeProperty('--metin'); };
  const simdiki = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--metin')) || 21;
  $$('[data-arac=buyut]').forEach(b => b.onclick = () => { boy = Math.min(34, simdiki() + 2); boyUygula(); store.set('boy', boy); });
  $$('[data-arac=kucult]').forEach(b => b.onclick = () => { boy = Math.max(15, simdiki() - 2); boyUygula(); store.set('boy', boy); });
  $$('[data-arac=tamekran]').forEach(b => b.onclick = async () => {
    try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); } catch (e) { /* tarayıcı izin vermediyse sessizce geç */ }
  });
  boyUygula();

  /* isteğe bağlı görseller: kapak ve yazar portresi */
  const G = window.HUZUR_GORSEL || {};
  if (G['img/kapak.jpg']) {
    const im = new Image(); im.className = 'foto'; im.alt = '';
    im.onload = () => im.classList.add('hazir');
    im.src = 'img/kapak.jpg';
    $('.kapak').insertBefore(im, $('.kapak .ic'));
  }
  if (G['img/tanpinar.jpg']) {
    const p = $('#portre'); const b = G['img/tanpinar.jpg'];
    p.innerHTML = `<img src="img/tanpinar.jpg" alt="Ahmet Hamdi Tanpınar’ın portre fotoğrafı" onerror="this.remove()">`;
    $('#portre-alt').textContent = 'Ahmet Hamdi Tanpınar. ' + (b.lisans || '');
  }

  const SG = window.SANAT_GORSEL || {};
  if (SG['img/camlibel.jpg']) { // uygun lisanslı bir fotoğraf eklenirse monogramın yerine geçer
    $('#portre-fnc').innerHTML = `<img src="img/camlibel.jpg?v=2" alt="Faruk Nafiz Çamlıbel’i canlandıran, yapay zekâ ile üretilmiş temsilî görsel" onerror="this.remove()">`;
    $('#portre-fnc-alt').textContent = 'Faruk Nafiz Çamlıbel. ' + (SG['img/camlibel.jpg'].lisans || '');
  }

  goster();
}
