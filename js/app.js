/* Huzur – Etkileşimli Okuma: uygulama mantığı */
{
  const K = window.HUZUR_KELIMELER || [];
  const G = window.HUZUR_GORSEL || {};
  const byId = Object.fromEntries(K.map(k => [k.id, k]));
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem('huzur.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('huzur.' + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------- sayfa yönlendirme (#giris #yazar #donem #okuma) ---------------- */
  const GORUNUMLER = ['giris', 'yazar', 'donem', 'okuma'];
  function goster() {
    const h = location.hash.replace('#', '');
    const g = GORUNUMLER.includes(h) ? h : 'giris';
    document.body.dataset.gorunum = g;
    $$('.sayfa').forEach(s => s.classList.toggle('acik', s.id === 's-' + g));
    $$('.menu a, .ust nav a').forEach(a => a.getAttribute('href') === '#' + g ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    if (g !== 'okuma') kapat(false);
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', goster);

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

  /* ---------------- açıklama paneli ---------------- */
  const panel = $('#panel'), okuma = $('#okuma');
  let aktif = null;
  const goruldu = new Set(store.get('goruldu', []).filter(id => byId[id]));

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function medyaHTML(m, k) {
    if (m.tur === 'kart') return `<div class="kart" role="img" aria-label="${esc(k.baslik)} kelimesinin Osmanlı harfleriyle yazılışı ve kökeni"><div class="osm" lang="ota">${m.osm}</div><div class="ok">${esc(m.okunus)}</div><div class="kok">${esc(m.koken)}</div><div class="not">Osmanlı Türkçesinde yazılışı</div></div>`;
    if (m.tur === 'dizi') return `<div class="harita">${dizi()}</div>`;
    if (m.tur === 'harita') return `<div class="harita">${harita(m.odak)}</div>`;
    const bilgi = G[m.src];
    if (!bilgi) return ''; // görsel dosyası projede yoksa gösterme
    return `<figure class="${bilgi.dik ? 'dik' : ''}"><img src="${m.src}" alt="${esc(m.alt)}" loading="lazy" onerror="this.parentNode.classList.add('yok')"><figcaption>${esc(bilgi.alt_yazi || m.alt_yazi)}<span class="lis">${esc(bilgi.lisans || '')}</span></figcaption></figure>`;
  }
  function ac(id, odaklan) {
    const k = byId[id]; if (!k) return;
    aktif = id;
    const i = K.indexOf(k);
    panel.innerHTML = `
      <div class="panel-bas"><div><div class="tur">${esc(k.tur)}</div><h3>${esc(k.baslik)}</h3><div class="ifade">Metinde: “${esc(k.ifade)}”</div></div>
        <button class="kapat" id="kapat" aria-label="Açıklamayı kapat">×</button></div>
      <div class="panel-ic">
        <div class="medya">${k.medya.map(m => medyaHTML(m, k)).join('')}</div>
        <div class="blok"><h4>Anlamı</h4><p>${k.anlam}</p></div>
        <div class="blok"><h4>Metindeki kullanımı</h4><p>${k.metin}</p></div>
        <div class="blok"><h4>Tarihsel ve kültürel arka plan</h4><p>${k.arka}</p></div>
        <div class="dusun"><h4>Düşün</h4><p>${k.dusun}</p></div>
        <p class="kaynak">Kaynak: ${esc(k.kaynak)}</p>
        <div class="panel-nav"><button id="onceki" ${i === 0 ? 'disabled' : ''}>‹ Önceki ifade</button><button id="sonraki" ${i === K.length - 1 ? 'disabled' : ''}>Sonraki ifade ›</button></div>
        <p class="kaynak" style="text-align:center">${i + 1} / ${K.length}</p>
      </div>`;
    panel.scrollTop = 0;
    okuma.classList.add('panelli');
    $$('.w').forEach(w => w.classList.toggle('aktif', w.dataset.id === id));
    goruldu.add(id); store.set('goruldu', [...goruldu]); ilerleme();
    $('#kapat').onclick = () => kapat(true);
    $('#onceki').onclick = () => gec(-1);
    $('#sonraki').onclick = () => gec(1);
    if (odaklan) panel.focus({ preventScroll: true });
  }
  function gec(d) {
    const i = K.findIndex(k => k.id === aktif) + d;
    if (i < 0 || i >= K.length) return;
    const id = K[i].id;
    const w = document.querySelector(`.w[data-id="${id}"]`);
    if (w && innerWidth > 900) w.scrollIntoView({ block: 'center', behavior: 'smooth' });
    ac(id);
  }
  function kapat(geriOdak) {
    if (!okuma.classList.contains('panelli')) return;
    okuma.classList.remove('panelli');
    const w = document.querySelector(`.w[data-id="${aktif}"]`);
    $$('.w.aktif').forEach(x => x.classList.remove('aktif'));
    if (geriOdak && w) w.focus({ preventScroll: true });
    aktif = null;
  }
  function ilerleme() {
    $('#sayac').textContent = goruldu.size;
    $('#cubuk').style.width = (goruldu.size / K.length * 100) + '%';
    $$('.w').forEach(w => w.classList.toggle('goruldu', goruldu.has(w.dataset.id)));
    $('#tebrik').classList.toggle('var', goruldu.size === K.length);
  }

  /* metindeki ifadeleri etkileşimli yap */
  $$('.w').forEach(w => {
    const k = byId[w.dataset.id]; if (!k) return;
    w.dataset.renk = k.renk;
    w.setAttribute('role', 'button');
    w.setAttribute('tabindex', '0');
    w.setAttribute('aria-label', `${w.textContent}: açıklamayı aç`);
    w.addEventListener('click', () => ac(k.id));
    w.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ac(k.id, true); } });
  });
  $('#perde').addEventListener('click', () => kapat(false));
  addEventListener('keydown', e => {
    if (document.body.dataset.gorunum !== 'okuma' || !aktif) return;
    if (e.key === 'Escape') kapat(true);
    else if (e.key === 'ArrowRight' && !e.target.closest('input,textarea')) gec(1);
    else if (e.key === 'ArrowLeft' && !e.target.closest('input,textarea')) gec(-1);
  });

  /* bütüncül anlama: ifade çipleri ve genel harita */
  $$('.cipler').forEach(c => {
    c.innerHTML = c.dataset.grup.split(',').map(id => {
      const k = byId[id];
      return `<button class="cip" data-id="${id}" style="color:var(--${k.renk === 'altin' ? 'altinr' : k.renk})">${esc(k.ifade)}</button>`;
    }).join('');
  });
  document.addEventListener('click', e => {
    const c = e.target.closest('.cip'); if (!c) return;
    const w = document.querySelector(`.w[data-id="${c.dataset.id}"]`);
    if (w) w.scrollIntoView({ block: 'center', behavior: 'smooth' });
    ac(c.dataset.id);
  });
  $('#genel-harita').innerHTML = harita('hepsi');

  /* okuma araçları */
  let boy = store.get('boy', 0);
  const boyUygula = () => { if (boy) document.documentElement.style.setProperty('--metin', boy + 'px'); else document.documentElement.style.removeProperty('--metin'); };
  const simdiki = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--metin')) || 21;
  $('#buyut').onclick = () => { boy = Math.min(34, simdiki() + 2); boyUygula(); store.set('boy', boy); };
  $('#kucult').onclick = () => { boy = Math.max(15, simdiki() - 2); boyUygula(); store.set('boy', boy); };
  $('#tamekran').onclick = async () => {
    try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); } catch (e) { /* tarayıcı izin vermediyse sessizce geç */ }
  };
  boyUygula();

  /* isteğe bağlı görseller: kapak ve yazar portresi */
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

  ilerleme();
  goster();
}
