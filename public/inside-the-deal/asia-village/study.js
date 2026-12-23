(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const chapters = {
    en: [
      ['Entrance', 'Blaine, Minnesota', 'Asia Village', 'A grocery store draws people in. How many go upstairs for dinner?', 'Open the building', 'The curved entrance, red sign and silver columns at Asia Village.'],
      ['Cutaway', 'Northtown Mall', 'The walk upstairs', 'In 130,000 square feet, a sign can be easy to miss. I’d compare the view from the parking lot with the view from inside the mall.', 'Start at 8 Mart', 'The roof separates from a second floor with restaurants and entertainment above a grocery store and food hall.'],
      ['Market', 'First floor', '8 Mart', 'Follow a shopper leaving the checkout. Can they see what’s upstairs before they turn toward the exit?', 'Go upstairs', 'Grocery aisles and checkouts flank the escalators opposite the food hall.'],
      ['Dining', 'Second floor', 'Spice & Smoke', 'I’d count who rides up and who enters the restaurant, then compare weekday lunch with weekend dinner.', 'Test the lease', 'Illustrative upstairs dining room with booths, tabletop grills and copper exhaust hoods.'],
      ['Lease math', 'Example only', 'What would it take?', 'Margin is what’s left after variable costs. All figures are examples.', '', 'The two floors of the property in a separated architectural view.']
    ],
    es: [
      ['Entrada', 'Blaine, Minnesota', 'Asia Village', 'El supermercado atrae visitantes. ¿Cuántos suben a cenar?', 'Abrir el edificio', 'Entrada curva de Asia Village con letrero rojo y columnas plateadas.'],
      ['Edificio', 'Northtown Mall', 'La ruta al comedor', 'En 130,000 pies cuadrados, un letrero puede pasar inadvertido. Compararía la vista desde el estacionamiento con la del interior del centro comercial.', 'Ir a 8 Mart', 'El techo se eleva sobre los restaurantes y el área de juegos. Abajo están el supermercado y la zona de comidas.'],
      ['Mercado', 'Primer piso', '8 Mart', 'Al salir de la caja, ¿puede el cliente ver qué hay arriba antes de dirigirse a la salida?', 'Subir al segundo piso', 'Pasillos y cajas junto a las escaleras mecánicas, frente a la zona de comidas.'],
      ['Comedor', 'Segundo piso', 'Spice & Smoke', 'Contaría cuántas personas suben y cuántas entran al restaurante. Lo haría al mediodía entre semana y a la hora de cenar el fin de semana.', 'Calcular el costo', 'Comedor ilustrativo con parrillas en las mesas y campanas de cobre.'],
      ['Costos', 'Ejemplo', '¿Cuánto hay que vender?', 'El margen es lo que queda por pedido después de los costos variables. Las cifras son ejemplos y no provienen del restaurante.', '', 'Vista separada de los dos pisos del edificio.']
    ]
  };
  const frames = [0, 54, 96, 144, 180];
  const ease = x => x * x * (3 - 2 * x);
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const path = n => './frames/' + String(n).padStart(3,'0') + '.webp';
  const stage = $('#stage'), tour = $('#tour'), scrub = $('#scrub'), picture = $('#picture');
  const notes = $('#sources'), viewer = $('#viewer'), detail = $('.detail');
  let lang = new URLSearchParams(location.search).get('lang') === 'es' ? 'es' : 'en';
  const tr = (en, es) => lang === 'es' ? es : en;
  let selected = -1, current = 0, request = 0, playing = false, target = 0;
  let maxScroll = 1, displayed = 0, inspectIndex = 0, expectedScroll = -1;
  let queued = false;
  const ready = new Map(), pending = new Set(), failed = new Set();
  // Keep a short decoded window. Avoid retaining a full film strip on mobile.
  const buffer = navigator.connection?.saveData ? 1 : 8;
  let direction = 1;
  function paint() {
    if (displayed === target) return;
    let best = displayed;
    for (const n of ready.keys()) {
      if (Math.abs(n-target) < Math.abs(best-target)) best = n;
    }
    if (displayed === best) return;
    displayed = best;
    picture.src = ready.get(best).src;
  }
  function loadNext() {
    const queue = [target];
    if (!reduced.matches) {
      for (let i=1;i<=buffer;i++) queue.push(target+i*direction);
      queue.push(target-direction);
    }
    for (const n of queue) {
      if (pending.size >= 4) break;
      if (n < 0 || n > 180 || pending.has(n) || ready.has(n) || failed.has(n)) continue;
      const img = new Image();
      pending.add(n);
      img.src = path(n);
      img.decode().then(() => {
        ready.set(n,img);
        for (const k of ready.keys()) {
          if (Math.abs(k-target)>buffer+3 && k !== displayed) ready.delete(k);
        }
        paint();
      }).catch(() => {
        failed.add(n);
        if (target === n) {
          const alternative = frames.find(f => Math.abs(n-f) < 28 && !failed.has(f));
          if (alternative !== undefined) target = alternative;
        }
      }).finally(() => {
        pending.delete(n);
        loadNext();
      });
    }
  }
  function calculate() {
    const controls = all('.fields input');
    const [cost, margin, days] = controls.map(input => input.valueAsNumber);
    controls.forEach((input, i) => {
      const text = (i < 2 ? '$' : '') + input.valueAsNumber.toLocaleString('en-US');
      input.previousElementSibling.value = text;
      input.setAttribute('aria-valuetext',text);
    });
    $('#result').textContent = Math.ceil(cost/(margin*days));
  }
  function showChapter(index) {
    selected = index;
    stage.dataset.step = index;
    const row = chapters[lang][index];
    const continueFocus = index===4 && document.activeElement===$('#advance');
    $('#where').textContent = row[1];
    $('#title').textContent = row[2];
    $('#copy').textContent = row[3];
    $('#advance span').textContent = row[4];
    picture.alt = row[5];
    $('#advance').hidden = index === 4;
    $('#math').hidden = index !== 4;
    if(continueFocus)$('#cost').focus({preventScroll:true});
    all('#chapters button').forEach((button,i) => {
      if (i === index) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    });
    const editorial = $('#editorial');
    editorial.scrollTop = 0;
    if (!reduced.matches) editorial.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280});
  }
  function tourLabel() {
    tour.hidden = reduced.matches;
    tour.parentElement.classList.toggle("quiet", reduced.matches);
    const symbol = playing ? '#pause' : '#play';
    if ($('#tour use').getAttribute('href') !== symbol) $('#tour use').setAttribute('href',symbol);
    const tourText = playing ? tr('Pause tour','Pausar') :
      current>=179 ? tr('Replay tour','Repetir') : tr('Play tour','Reproducir');
    if ($('#tour span').textContent !== tourText) $('#tour span').textContent=tourText;
    $('.hint').hidden = current>10;
  }
  function update(value) {
    current = clamp(value,0,180);
    const index = frames.reduce((closest,f,i) => Math.abs(f-current)<Math.abs(frames[closest]-current) ? i : closest, 0);
    if (index !== selected) showChapter(index);
    const frame = reduced.matches ? frames[index] : Math.round(current);
    if (frame !== target) direction = frame > target ? 1 : -1;
    target = frame;
    paint();
    loadNext();
    $('#pins').hidden = Math.abs(target-54) > 3;
    $('#progress').style.setProperty('--distance', (current/1.8)+'%');
    scrub.value = Math.round(current);
    scrub.setAttribute('aria-valuetext',chapters[lang][index][0]);
    tourLabel();
  }
  function put(value) {
    expectedScroll = Math.round(maxScroll*value/180);
    window.scrollTo(0,expectedScroll);
    update(value);
  }
  function stop() {
    cancelAnimationFrame(request);
    request = 0;
    playing = false;
    tourLabel();
  }
  function go(index) {
    stop();
    const dest = frames[clamp(index,0,4)];
    const start = current, duration = Math.max(360,Math.abs(dest-start)*19);
    if (reduced.matches || Math.abs(dest-start)<1) return put(dest);
    const then = performance.now();
    function tick(now) {
      const t = clamp((now-then)/duration,0,1);
      put(start+(dest-start)*ease(t));
      if (t<1) request = requestAnimationFrame(tick);
      else request = 0;
    }
    request = requestAnimationFrame(tick);
  }
  function play() {
    if (playing) return stop();
    stop();
    if (current>=179) put(0);
    playing = true;
    let previous = performance.now(), hold = current < 1 ? 1200 : 0;
    const tick = now => {
      if (!playing) return;
      const elapsed = Math.min(now-previous,65);
      previous = now;
      if (hold>0) hold -= elapsed;
      else if (Math.abs(displayed-current)<3 || failed.has(target)) {
        const next = frames.find(f => f > current);
        if (next === undefined) return stop();
        put(Math.min(next,current+elapsed*.022));
        if (current === next) hold = next===180 ? 0 : 3800;
      }
      if (current>=180) stop();
      else request = requestAnimationFrame(tick);
    };
    tourLabel();
    request = requestAnimationFrame(tick);
  }
  function translate() {
    document.documentElement.lang = lang;
    document.title = tr('Asia Village | Inside the Deal with Danilo Ojeda','Asia Village | Dentro del negocio con Danilo Ojeda');
    all('[data-en]').forEach(node => node.textContent=node.dataset[lang]);
    $('#language').textContent=tr('ES','EN');
    $('#language').lang=tr('es','en');
    $('#language').setAttribute('aria-label',tr('Ver en español','View in English'));
    $('#enlarge').setAttribute('aria-label',tr('Inspect model','Ampliar modelo'));
    $('#source').setAttribute('aria-label',tr('Study notes','Notas'));
    $('nav').setAttribute('aria-label',tr('Tour chapters','Capítulos'));
    scrub.setAttribute('aria-label',tr('Explore the building','Explorar el edificio'));
    all('.close').forEach(b=>b.setAttribute('aria-label',tr('Close','Cerrar')));
    $('#prev').setAttribute('aria-label',tr('Previous view','Vista anterior'));
    $('#forward').setAttribute('aria-label',tr('Next view','Siguiente vista'));
    all('#sources section').forEach(el=>el.hidden=el.lang!==lang);
    all('#chapters button span').forEach((span,i)=>span.textContent=chapters[lang][i][0]);
    const base = (location.protocol==='file:'?'https://daniloojeda.com':'') + tr('/','/es');
    $('.home').href = base+'#asia-village';
    $('.inquiry').href = base+'#tenant-contact';
    $('#series-mobile').textContent=tr('Inside the Deal','Dentro del negocio');
    selected = -1;
    update(current);
    calculate();
  }
  function zoom(enable) {
    detail.classList.toggle('zoom',enable);
    $('#magnify').textContent = enable ? '1×' : '2×';
    $('#magnify').setAttribute('aria-label',enable?tr('Fit to view','Ajustar a pantalla'):tr('Zoom in','Ampliar'));
    detail.scrollLeft=(detail.scrollWidth-detail.clientWidth)/2;
    detail.scrollTop=(detail.scrollHeight-detail.clientHeight)/2;
  }
  function inspect(index) {
    inspectIndex=clamp(index,0,4);
    $('#view-title').textContent='Asia Village · '+chapters[lang][inspectIndex][0];
    $('.detail img').src=path(frames[inspectIndex]);
    $('.detail img').alt=chapters[lang][inspectIndex][5];
    $('#prev').disabled = inspectIndex===0;
    $('#forward').disabled = inspectIndex===4;
    zoom(false);
  }
  function measure() {
    maxScroll = Math.max(1,document.documentElement.scrollHeight-innerHeight);
    update(scrollY/maxScroll*180);
  }
  addEventListener('resize',measure);
  addEventListener('scroll',()=>{
    if (queued) return;
    queued = true;
    requestAnimationFrame(()=>{
      queued=false;
      if (Math.abs(scrollY-expectedScroll)<1) return;
      expectedScroll=-1;
      stop();
      update(scrollY/maxScroll*180);
    });
  },{passive:true});
  for (const type of ['wheel','touchstart','pointerdown']) addEventListener(type,e=>{
    if (!e.target.closest('#tour') && (playing || request)) stop();
  },{passive:true});
  addEventListener('keydown',e=>{
    if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.target.matches('input') || notes.open) return;
    const direction = {ArrowRight:1,ArrowLeft:-1,PageUp:-1,PageDown:1}[e.key];
    if (!direction) return;
    e.preventDefault();
    if (viewer.open) inspect(inspectIndex+direction);
    else go(selected+direction);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  reduced.addEventListener('change',()=>{stop();update(current)});
  $('#language').onclick=()=>{
    stop();
    lang=tr('es','en');
    if (location.protocol!=='file:') {
      const url=new URL(location.href);
      if(lang==='es')url.searchParams.set('lang','es');
      else url.searchParams.delete('lang');
      history.replaceState(null,'',url);
    }
    translate();
  };
  $('#source').onclick=()=>{stop();notes.showModal()};
  $('#enlarge').onclick=()=>{stop();inspect(selected);viewer.showModal()};
  $('#prev').onclick=()=>inspect(inspectIndex-1);
  $('#forward').onclick=()=>inspect(inspectIndex+1);
  $('#magnify').onclick=$('.detail img').onclick=()=>zoom(!detail.classList.contains('zoom'));
  all('.close').forEach(button=>button.onclick=()=>button.closest('dialog').close());
  viewer.addEventListener('close',()=>{if(inspectIndex!==selected)put(frames[inspectIndex])});
  all('[data-stop]').forEach(b=>b.onclick=()=>go(Number(b.dataset.stop)));
  $('#advance').onclick=()=>go(selected+1);
  scrub.oninput=()=>{stop();put(scrub.valueAsNumber)};
  tour.onclick=play;
  $('#math').oninput=calculate;
  $('#math').onsubmit=e=>e.preventDefault();
  translate();
  measure();
})();
