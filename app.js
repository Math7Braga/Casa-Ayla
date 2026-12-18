/* Casa Ayla — loja */
(() => {
  const WHATSAPP = '5521996766783';
  const PIX = 'casaaylalojavelas@gmail.com';
  const IMG = (n) => `assets/img/${n}.jpg`;
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const COLORS = [
    { name: 'Verde', hex: '#7DB862' },
    { name: 'Amarelo', hex: '#E7C25C' },
    { name: 'Marrom', hex: '#7A5235' },
    { name: 'Rosa', hex: '#E9A6C0' },
    { name: 'Azul', hex: '#8BAEDA' },
  ];
  const AROMAS = ['Lavanda', 'Baunilha'];
  const POTE_DETAILS = `<ul>
      <li>Vela aromática em pote de vidro, esculpida à mão</li>
      <li>Acompanha tampa de madeira</li>
      <li>Pavio de algodão encerado</li>
      <li>Aromas: Lavanda ou Baunilha</li>
      <li>Peça artesanal: pequenas variações tornam cada vela única</li>
    </ul>`;

  /* ---------- Catálogo ---------- */
  const PRODUCTS = [
    { id: 'make-a-wish', group: 'assinatura', num: '01', name: 'Make a Wish', pt: 'Faça um pedido', badge: 'Estrelas douradas', tags: ['esculpida'],
      desc: 'Estrelinhas douradas espalhadas como desejos. Acenda, feche os olhos e faça o seu pedido.',
      imgs: ['wish-1', 'wish-2'], sizes: [[100, 55.90, 25], [200, 82.90, 40]] },
    { id: 'write-your-story', group: 'assinatura', num: '02', name: 'Write Your Story', pt: 'Escreva sua história', badge: 'Marmorizada', tags: ['cores'], colors: true,
      desc: 'Marmorizada à mão, com brilho suave. Cada vela é única, como cada nova página da sua história.',
      imgs: ['story-1', 'story-4', 'story-2', 'story-3', 'story-5'], sizes: [[100, 65.90, 25], [200, 92.90, 40]] },
    { id: 'reach-for-the-stars', group: 'assinatura', num: '03', name: 'Reach for the Stars', pt: 'Alcance as estrelas', badge: 'Esculpida', tags: ['esculpida'],
      desc: 'Estrelas esculpidas em cera com glitter rosado e iridescente. Para quem sonha alto.',
      imgs: ['stars-3', 'stars-1', 'stars-2', 'stars-4'], sizes: [[100, 52.90, 25], [200, 72.90, 40]] },
    { id: 'let-it-bloom', group: 'assinatura', num: '04', name: 'Let It Bloom', pt: 'Deixe florescer', badge: 'Rosas esculpidas', tags: ['esculpida', 'floral'],
      desc: 'Rosas brancas esculpidas em cera, delicadas e cheias de brilho. Um convite para florescer.',
      imgs: ['bloom-2', 'bloom-1', 'bloom-3', 'bloom-4'], sizes: [[100, 52.90, 25], [200, 72.90, 40]] },
    { id: 'happy-soul', group: 'assinatura', num: '05', name: 'Happy Soul', pt: 'Alma feliz', badge: 'Degradê', tags: ['floral', 'cores'], colors: true,
      desc: 'Degradê suave com flores esculpidas no topo. Para fazer o que deixa a sua alma feliz.',
      imgs: ['soul-1'], sizes: [[100, 55.90, 25], [200, 82.90, 40]] },
    { id: 'slow-down', group: 'assinatura', num: '06', name: 'Slow Down', pt: 'Desacelere', badge: 'Flores secas', tags: ['floral'],
      desc: 'Flores secas naturais delicadamente dispostas sobre a cera. Um respiro para desacelerar e cuidar de si.',
      imgs: ['slow-1', 'slow-3', 'slow-2', 'slow-4', 'slow-5', 'slow-6'], sizes: [[100, 65.90, 25], [200, 92.90, 40]] },

    { id: 'sagrada-familia', group: 'natal', name: 'Sagrada Família', type: 'Vela escultura · cor marfim', price: 49.90,
      desc: 'Presépio em arco de folhagens com Maria, José e o Menino Jesus na manjedoura. Delicada, em tom marfim, traz o sentido do Natal para a casa.',
      imgs: ['sagrada-1'] },
    { id: 'quebra-nozes', group: 'natal', name: 'Soldadinho Quebra-Nozes', type: 'Vela escultura · cor marfim', price: 89.90,
      desc: 'O clássico soldadinho do Natal em versão vela, com chapéu, farda e botas esculpidos em detalhe. Lindo sozinho ou junto da sua coleção.',
      imgs: ['quebranozes-1'] },
    { id: 'bosque-nevado', group: 'natal', name: 'Bosque Nevado', type: 'Vela aromática em pote', price: 89.90,
      desc: 'Duas arvorezinhas e uma casinha esculpidas sobre um campo de neve com brilho, em pote de vidro transparente com dois pavios.',
      imgs: ['bosque-1', 'bosque-2', 'bosque-3'] },
    { id: 'especial-de-natal', group: 'natal', name: 'Especial de Natal', type: 'Vela em pote · pavio de madeira', price: 69.90,
      desc: 'Pote de vidro fosco com laço de veludo vinho e sininho dourado. Pavio de madeira que crepita ao queimar e brilho dourado na superfície.',
      imgs: ['especial-1', 'especial-2', 'especial-3'] },
  ];
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  const BUTTER = {
    id: 'vela-manteiga', name: 'Vela de Manteiga Temperada', img: 'manteiga-1',
    flavors: [['Ervas finas', 0], ['Cebola, alho e salsa', 0], ['Queijo parmesão', 2], ['Mel e pimenta calabresa', 2], ['Alecrim', 0]],
    kits: [['Kit 1', 'Manteiga + kit torrada', 39.90], ['Kit 2', 'Manteiga + kit torrada + pão', 69.90]],
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Render: coleção assinatura ---------- */
  const gridA = $('[data-grid="assinatura"]');
  if (gridA) gridA.innerHTML = PRODUCTS.filter((p) => p.group === 'assinatura').map((p) => `
    <article class="card reveal" data-id="${p.id}" data-tags="${p.tags.join(' ')}" tabindex="0">
      <div class="card__media">
        <span class="card__badge">${p.badge}</span>
        <img src="${IMG(p.imgs[0])}" alt="Vela ${p.name}" loading="lazy">
        ${p.imgs[1] ? `<img class="alt" src="${IMG(p.imgs[1])}" alt="" loading="lazy">` : ''}
        <button class="card__quick" data-open-product="${p.id}">Escolher opções</button>
      </div>
      <p class="card__num">Nº ${p.num}</p>
      <h3>${p.name}</h3>
      <p class="card__pt">${p.pt}</p>
      <p class="card__price"><small>a partir de</small> ${brl(p.sizes[0][1])}</p>
      ${p.colors ? `<div class="card__swatches">${COLORS.map((c) => `<i style="background:${c.hex}" title="${c.name}"></i>`).join('')}</div>` : ''}
    </article>`).join('');

  /* ---------- Render: Natal ---------- */
  const gridN = $('[data-grid="natal"]');
  if (gridN) gridN.innerHTML = PRODUCTS.filter((p) => p.group === 'natal').map((p) => {
    const [int, dec] = p.price.toFixed(2).split('.');
    return `
    <article class="ncard reveal" data-id="${p.id}" tabindex="0">
      <div class="ncard__arch"><img src="${IMG(p.imgs[0])}" alt="Vela ${p.name}" loading="lazy"></div>
      <h3>${p.name}</h3>
      <div class="ncard__orn">✦</div>
      <p class="ncard__type">${p.type}</p>
      <span class="tag"><small>R$</small>${int},${dec}</span>
      <button class="ncard__add" data-quick-add="${p.id}">Adicionar à sacola</button>
    </article>`;
  }).join('');

  /* ---------- Filtros ---------- */
  $$('.chip').forEach((chip) => chip.addEventListener('click', () => {
    $$('.chip').forEach((c) => c.classList.toggle('is-active', c === chip));
    const f = chip.dataset.filter;
    $$('.card', gridA).forEach((card) => {
      card.classList.toggle('is-hidden', f !== 'all' && !card.dataset.tags.split(' ').includes(f));
    });
  }));

  /* ---------- Sacola ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('casa-ayla-cart')) || []; } catch { cart = []; }
  const save = () => localStorage.setItem('casa-ayla-cart', JSON.stringify(cart));
  const cartEl = $('[data-cart]');
  const overlay = $('[data-overlay]');

  function addToCart(item) {
    const found = cart.find((c) => c.key === item.key);
    if (found) found.qty += item.qty; else cart.push(item);
    save(); renderCart();
    const btn = $('.cart-btn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    toast(`${item.name} adicionada à sacola`);
  }

  function renderCart() {
    const count = cart.reduce((s, c) => s + c.qty, 0);
    const countEl = $('[data-cart-count]');
    countEl.textContent = count;
    countEl.classList.toggle('has-items', count > 0);
    const body = $('[data-cart-items]');
    $('[data-cart-foot]').classList.toggle('is-hidden', !cart.length);
    if (!cart.length) {
      body.innerHTML = `<div class="cart__empty">
        <svg viewBox="0 0 40 40"><path d="M10 18h20v13a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V18z"/><ellipse cx="20" cy="18" rx="10" ry="2.5"/><path d="M20 6c2 2.6 2.6 4.4 2 6a2.2 2.2 0 0 1-4 0c-.6-1.6 0-3.4 2-6z"/></svg>
        <h3>Sua sacola está vazia</h3><p>Escolha uma vela e acenda um momento especial.</p>
        <a href="index.html#colecao" class="btn btn--line" data-cart-close>Ver coleção</a></div>`;
    } else {
      body.innerHTML = cart.map((c, i) => `
        <div class="citem">
          <img src="${IMG(c.img)}" alt="">
          <div>
            <h4>${c.name}</h4>
            <p>${c.details || '&nbsp;'}</p>
            <div class="qty" data-line="${i}"><button data-act="dec" aria-label="Diminuir">−</button><span>${c.qty}</span><button data-act="inc" aria-label="Aumentar">+</button></div>
          </div>
          <div class="citem__right">
            <span class="citem__price">${brl(c.price * c.qty)}</span>
            <button class="citem__rm" data-rm="${i}">Remover</button>
          </div>
        </div>`).join('');
    }
    $('[data-cart-total]').textContent = brl(cart.reduce((s, c) => s + c.price * c.qty, 0));
  }

  $('[data-cart-items]').addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]');
    const rm = e.target.closest('[data-rm]');
    if (act) {
      const i = +act.parentElement.dataset.line;
      cart[i].qty += act.dataset.act === 'inc' ? 1 : -1;
      if (cart[i].qty < 1) cart.splice(i, 1);
    } else if (rm) {
      cart.splice(+rm.dataset.rm, 1);
    } else return;
    save(); renderCart();
  });

  function openCart() { cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-open'); document.body.classList.add('locked'); }
  function closeCart() { cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true'); if (!pmodal.open) { overlay.classList.remove('is-open'); document.body.classList.remove('locked'); } }
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cart-open]')) openCart();
    if (e.target.closest('[data-cart-close]')) closeCart();
  });

  $('[data-checkout]').addEventListener('click', () => {
    const lines = cart.map((c) => `• ${c.qty}x ${c.name}${c.details ? ` (${c.details})` : ''} — ${brl(c.price * c.qty)}`);
    const total = brl(cart.reduce((s, c) => s + c.price * c.qty, 0));
    const note = $('[data-cart-note]').value.trim();
    const msg = [
      'Olá, Casa Ayla! ✨ Gostaria de fazer este pedido:', '', ...lines, '',
      `*Subtotal: ${total}*`,
      note ? `\nObservações: ${note}` : '',
      '', `Pagamento via Pix (${PIX}).`,
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  /* ---------- Modal de produto ---------- */
  const pmodal = $('[data-pmodal]');
  let current = null;
  let sel = {};
  let pmQty = 1;

  function openProduct(id) {
    const p = byId[id]; if (!p) return;
    current = p; pmQty = 1;
    sel = { size: 0, aroma: p.group === 'assinatura' ? AROMAS[0] : null, color: p.colors ? COLORS[0].name : null, img: 0 };
    $('[data-pm-num]').textContent = p.group === 'natal' ? 'Coleção de Natal' : `Nº ${p.num} · Coleção Assinatura`;
    $('[data-pm-name]').textContent = p.name;
    $('[data-pm-pt]').textContent = p.pt || p.type || '';
    $('[data-pm-desc]').textContent = p.desc;
    $('[data-pm-details]').innerHTML = p.group === 'natal'
      ? `<ul><li>${p.type}</li><li>Feita à mão, peça a peça</li><li>Embalada com carinho, pronta para presentear</li><li>Peça artesanal: pequenas variações tornam cada vela única</li></ul>`
      : POTE_DETAILS;
    $('[data-pm-thumbs]').innerHTML = p.imgs.length > 1
      ? p.imgs.map((n, i) => `<button data-thumb="${i}" class="${i === 0 ? 'is-active' : ''}"><img src="${IMG(n)}" alt=""></button>`).join('') : '';
    renderOptions();
    setImg(0);
    pmodal.show();
    requestAnimationFrame(() => pmodal.classList.add('is-open'));
    overlay.classList.add('is-open'); document.body.classList.add('locked');
  }

  function closeProduct() {
    pmodal.classList.remove('is-open');
    setTimeout(() => pmodal.close(), 350);
    if (!cartEl.classList.contains('is-open')) { overlay.classList.remove('is-open'); document.body.classList.remove('locked'); }
  }

  function setImg(i) {
    sel.img = i;
    $('[data-pm-main]').src = IMG(current.imgs[i]);
    $('[data-pm-main]').alt = `Vela ${current.name}`;
    $$('[data-thumb]').forEach((t) => t.classList.toggle('is-active', +t.dataset.thumb === i));
  }

  function unitPrice() { return current.sizes ? current.sizes[sel.size][1] : current.price; }

  function renderOptions() {
    const p = current;
    let html = '';
    if (p.sizes) {
      html += `<div class="opt"><p class="opt__label">Tamanho</p><div class="sizes">${p.sizes.map(([g, v, h], i) => `
        <button class="size ${i === sel.size ? 'is-active' : ''}" data-size="${i}"><em>${brl(v)}</em><strong>${g} g</strong><span>≈ ${h} horas de queima</span></button>`).join('')}</div></div>`;
    }
    if (sel.aroma) {
      html += `<div class="opt"><p class="opt__label">Aroma</p><div class="pills">${AROMAS.map((a) => `<button class="pill ${a === sel.aroma ? 'is-active' : ''}" data-aroma="${a}">${a}</button>`).join('')}</div></div>`;
    }
    if (p.colors) {
      html += `<div class="opt"><p class="opt__label">Cor · <span style="text-transform:none;letter-spacing:0;color:var(--muted)">${sel.color}</span></p><div class="swatches">${COLORS.map((c) => `
        <button class="swatch ${c.name === sel.color ? 'is-active' : ''}" data-color="${c.name}" aria-label="${c.name}"><i style="background:${c.hex}"></i>${c.name}</button>`).join('')}</div></div>`;
    }
    $('[data-pm-options]').innerHTML = html;
    $('[data-pm-price]').innerHTML = `${brl(unitPrice())}${p.sizes ? `<small>${p.sizes[sel.size][0]} g</small>` : ''}`;
    $('[data-pm-qty] span').textContent = pmQty;
  }

  pmodal.addEventListener('click', (e) => {
    const t = e.target.closest('[data-size],[data-aroma],[data-color],[data-thumb]');
    if (!t) return;
    if (t.dataset.size) sel.size = +t.dataset.size;
    if (t.dataset.aroma) sel.aroma = t.dataset.aroma;
    if (t.dataset.color) sel.color = t.dataset.color;
    if (t.dataset.thumb) return setImg(+t.dataset.thumb);
    renderOptions();
  });
  $('[data-pm-qty]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    pmQty = Math.max(1, pmQty + (b.textContent === '+' ? 1 : -1));
    $('[data-pm-qty] span').textContent = pmQty;
  });
  $('[data-pm-add]').addEventListener('click', () => {
    const p = current;
    const parts = [];
    if (p.sizes) parts.push(`${p.sizes[sel.size][0]} g`);
    if (sel.aroma) parts.push(sel.aroma);
    if (sel.color) parts.push(sel.color);
    addToCart({ key: [p.id, ...parts].join('|'), name: p.name, details: parts.join(' · '), price: unitPrice(), qty: pmQty, img: p.imgs[0] });
    closeProduct();
    setTimeout(openCart, 250);
  });
  $('[data-pmodal-close]').addEventListener('click', closeProduct);
  pmodal.addEventListener('cancel', (e) => { e.preventDefault(); closeProduct(); });

  overlay.addEventListener('click', () => { if (pmodal.open) closeProduct(); closeCart(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (pmodal.open) closeProduct(); else closeCart(); } });

  document.addEventListener('click', (e) => {
    const quick = e.target.closest('[data-quick-add]');
    if (quick) {
      e.stopPropagation();
      const p = byId[quick.dataset.quickAdd];
      addToCart({ key: p.id, name: p.name, details: p.type, price: p.price, qty: 1, img: p.imgs[0] });
      return;
    }
    const open = e.target.closest('[data-open-product]');
    if (open) return openProduct(open.dataset.openProduct);
    const card = e.target.closest('.card, .ncard');
    if (card) openProduct(card.dataset.id);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.matches('.card, .ncard')) openProduct(e.target.dataset.id);
  });

  /* ---------- Vela de manteiga ---------- */
  const butter = { flavor: 0, kit: 0, qty: 1 };
  const butterPrice = () => BUTTER.kits[butter.kit][2] + BUTTER.flavors[butter.flavor][1];
  function renderButter() {
    $('[data-butter-flavors]').innerHTML = BUTTER.flavors.map(([n, x], i) =>
      `<button class="pill ${i === butter.flavor ? 'is-active' : ''}" data-flavor="${i}">${n}${x ? `<small>+ ${brl(x)}</small>` : ''}</button>`).join('');
    $('[data-butter-kits]').innerHTML = BUTTER.kits.map(([k, d, v], i) =>
      `<button class="kit ${i === butter.kit ? 'is-active' : ''}" data-kit="${i}"><small>${k.toUpperCase()}</small><span>${d}</span><strong>${brl(v)}</strong></button>`).join('');
    $('[data-butter-qty] span').textContent = butter.qty;
    $('[data-butter-price]').textContent = brl(butterPrice() * butter.qty);
  }
  const hasButter = !!$('#manteiga');
  if (hasButter) $('#manteiga').addEventListener('click', (e) => {
    const f = e.target.closest('[data-flavor]');
    const k = e.target.closest('[data-kit]');
    const th = e.target.closest('[data-butter-thumb]');
    const q = e.target.closest('[data-butter-qty] button');
    if (f) butter.flavor = +f.dataset.flavor;
    if (k) butter.kit = +k.dataset.kit;
    if (q) butter.qty = Math.max(1, butter.qty + (q.textContent === '+' ? 1 : -1));
    if (th) {
      $('[data-butter-main]').src = IMG(th.dataset.butterThumb);
      $$('[data-butter-thumb]').forEach((b) => b.classList.toggle('is-active', b === th));
    }
    if (f || k || q) renderButter();
  });
  if (hasButter) $('[data-butter-add]').addEventListener('click', () => {
    const [kName, kDesc] = BUTTER.kits[butter.kit];
    const flavor = BUTTER.flavors[butter.flavor][0];
    addToCart({ key: `${BUTTER.id}|${butter.kit}|${butter.flavor}`, name: BUTTER.name, details: `${kName}: ${kDesc} · ${flavor}`, price: butterPrice(), qty: butter.qty, img: BUTTER.img });
    butter.qty = 1; renderButter();
    setTimeout(openCart, 250);
  });

  /* ---------- Copiar Pix ---------- */
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast('Chave Pix copiada'); }
    catch { toast(`Chave Pix: ${b.dataset.copy}`); }
  }));

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('[data-toast]');
    t.textContent = msg; t.classList.add('is-show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-show'), 2400);
  }

  /* ---------- Menu mobile ---------- */
  const menu = $('[data-menu]');
  $('[data-menu-open]').addEventListener('click', () => { menu.classList.add('is-open'); document.body.classList.add('locked'); });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a, [data-menu-close]')) { menu.classList.remove('is-open'); document.body.classList.remove('locked'); }
  });

  /* ---------- Header ao rolar ---------- */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Reveal + vídeos ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  const vio = new IntersectionObserver((entries) => entries.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) {
      if (!v.src && v.dataset.src) v.src = v.dataset.src;
      const p = v.play(); if (p) p.catch(() => {});
    } else if (!v.paused) v.pause();
  }), { threshold: 0.35 });
  $$('.film video').forEach((v) => {
    // Se o navegador não reproduzir o vídeo (ex.: HEVC), mantém a imagem de capa.
    v.addEventListener('error', () => { delete v.dataset.src; v.removeAttribute('src'); v.load(); }, { once: true });
    vio.observe(v);
  });

  /* ---------- Link ativo no menu ---------- */
  const page = location.pathname.split('/').pop() || 'index.html';
  $$('.nav a, .mobile-menu a, .footer nav a').forEach((a) => {
    if (a.getAttribute('href') === page) a.classList.add('is-current');
  });

  /* ---------- Acordeões exclusivos (FAQ) ---------- */
  $$('[data-faq] details').forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) $$('[data-faq] details').forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* ---------- Formulário de contato → WhatsApp ---------- */
  const form = $('[data-contact-form]');
  if (form) {
    $$('[data-topic]', form).forEach((b) => b.addEventListener('click', () => {
      $$('[data-topic]', form).forEach((o) => o.classList.toggle('is-active', o === b));
      form.elements.topic.value = b.dataset.topic;
    }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = form.elements;
      const name = f.name.value.trim();
      const text = f.message.value.trim();
      if (!name || !text) { toast('Preencha seu nome e a mensagem'); return; }
      const msg = [
        `Olá, Casa Ayla! ✨ Meu nome é ${name}.`,
        `Assunto: ${f.topic.value}`,
        f.date.value ? `Data desejada: ${new Date(f.date.value + 'T12:00').toLocaleDateString('pt-BR')}` : '',
        '', text,
      ].filter((l, i) => l || i > 2).join('\n');
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  if (hasButter) renderButter();
  renderCart();
})();
