(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const config = window.CLARA_CONFIG || {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const IMAGES = 'assets/images/';

  document.body.classList.toggle('motion-ready', !reduced.matches);

  /* ---------- Marca y datos editables (config.js) ---------- */
  const brand = config.brand || 'clara';
  const descriptor = config.descriptor || 'salud integral';
  $$('[data-brand]').forEach(el => { el.textContent = brand; });
  $$('[data-descriptor]').forEach(el => { el.textContent = descriptor; });
  $('#year').textContent = new Date().getFullYear();
  document.title = `${brand.toUpperCase()} ${descriptor.replace(/(^|\s)\S/g, c => c.toUpperCase())}`;
  if (config.demo === false) $('#demo-note').hidden = true;

  /* ---------- Menú móvil ---------- */
  const header = $('.site-header');
  const menuButton = $('.menu-button');
  const menu = $('#mobile-menu');
  function setMenu(open, returnFocus = false) {
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    updateHeader();
    if (!open && returnFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) setMenu(false, true); });
  window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) setMenu(false); });

  /* ---------- Cabecera compacta al desplazar y CTA móvil ---------- */
  const mobileBook = $('.mobile-book');
  const contact = $('#contacto');
  let scrollFrame = 0;
  function updateHeader() {
    scrollFrame = 0;
    header.classList.toggle('is-solid', window.scrollY > 180 || !menu.hidden);
    /* El CTA fijo se retira cuando el cierre ya ofrece el mismo botón. */
    mobileBook.classList.toggle('is-hidden', contact.getBoundingClientRect().top < window.innerHeight * .8);
  }
  function queueScroll() { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateHeader); }
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll, { passive: true });
  updateHeader();

  /* ---------- Navegación: marca la sección que se está leyendo ---------- */
  const navLinks = $$('.desktop-nav a, .mobile-menu > a');
  const spied = ['enfoque', 'cuidado', 'preguntas'].map(id => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const inView = new Set();
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) inView.add(entry.target.id); else inView.delete(entry.target.id);
      });
      const current = spied.find(section => inView.has(section.id));
      navLinks.forEach(link => {
        if (current && link.getAttribute('href') === `#${current.id}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    spied.forEach(section => spy.observe(section));
  }

  /* ---------- Estetoscopio: flotación (CSS), inclinación al cursor y pausa ---------- */
  const art = $('.hero-art');
  const tilt = $('.art-tilt');
  const motionToggle = $('.motion-toggle');
  const MAX_TILT_X = 2.5;
  const MAX_TILT_Y = 3.5;
  let paused = false;
  let visible = true;

  function syncMotion() {
    art.classList.toggle('is-paused', paused || reduced.matches || !visible || document.hidden);
    motionToggle.setAttribute('aria-pressed', String(paused));
    $('span', motionToggle).textContent = paused ? 'Reanudar movimiento' : 'Pausar movimiento';
    $('use', motionToggle).setAttribute('href', paused ? '#i-play' : '#i-pause');
  }
  motionToggle.addEventListener('click', () => { paused = !paused; syncMotion(); });
  art.addEventListener('pointermove', event => {
    if (paused || reduced.matches || !finePointer.matches) return;
    const rect = art.getBoundingClientRect();
    const x = Math.max(-.5, Math.min(.5, (event.clientX - rect.left) / rect.width - .5));
    const y = Math.max(-.5, Math.min(.5, (event.clientY - rect.top) / rect.height - .5));
    tilt.style.setProperty('--rx', `${(-y * 2 * MAX_TILT_X).toFixed(2)}deg`);
    tilt.style.setProperty('--ry', `${(x * 2 * MAX_TILT_Y).toFixed(2)}deg`);
  });
  art.addEventListener('pointerleave', () => {
    tilt.style.setProperty('--rx', '0deg');
    tilt.style.setProperty('--ry', '0deg');
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; syncMotion(); }).observe(art);
  }
  document.addEventListener('visibilitychange', syncMotion);
  reduced.addEventListener('change', () => {
    document.body.classList.toggle('motion-ready', !reduced.matches);
    syncMotion();
  });
  syncMotion();

  /* ---------- Selector de áreas ---------- */
  const areas = {
    consulta: { title: 'Consulta y orientación', image: 'health-consultation', width: 1672, position: '45% center', alt: 'Conversación en un consultorio luminoso', description: 'Una primera conversación para conocer lo que buscas, revisar tus dudas y definir contigo cómo continuar.' },
    prevencion: { title: 'Prevención', image: 'health-portrait', width: 1122, position: '50% 22%', alt: 'Retrato conceptual de una profesional de salud', description: 'Un enfoque que toma en cuenta tu contexto para conversar sobre una atención preventiva de forma individual.' },
    bienestar: { title: 'Bienestar y hábitos', image: 'healthy-movement', width: 1536, position: 'center', alt: 'Dos personas caminando y conversando al aire libre', description: 'Explorar cómo tu vida diaria se relaciona con lo que necesitas, desde una perspectiva integral y cercana.' },
    seguimiento: { title: 'Acompañamiento', image: 'health-architecture', width: 1672, position: 'center', alt: 'Espacio conceptual de un centro de salud contemporáneo', description: 'Tener claridad sobre el siguiente paso y un espacio para revisar tus preguntas a lo largo del proceso.' }
  };
  const srcsetFor = data => `${IMAGES}${data.image}-960.webp 960w, ${IMAGES}${data.image}.webp ${data.width}w`;

  const tabs = $$('.care-tab');
  const panel = $('#care-panel');
  const careImage = $('#care-image');
  const careDetail = $('.care-detail');
  let selected = 'consulta';
  let changeToken = 0;

  function selectArea(tab, focus = false) {
    if (focus) tab.focus();
    if (tab.dataset.care === selected) return;
    selected = tab.dataset.care;
    const data = areas[selected];
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);

    const token = ++changeToken;
    const apply = () => {
      if (token !== changeToken) return;
      $('#care-chip').textContent = data.title;
      $('#care-description').textContent = data.description;
      careImage.srcset = srcsetFor(data);
      careImage.src = `${IMAGES}${data.image}.webp`;
      careImage.alt = data.alt;
      careImage.style.objectPosition = data.position;
      const reveal = () => {
        if (token !== changeToken) return;
        careImage.classList.remove('is-changing');
        careDetail.classList.remove('is-changing');
      };
      if (careImage.decode) careImage.decode().then(reveal, reveal); else reveal();
    };
    if (reduced.matches) { apply(); return; }
    careImage.classList.add('is-changing');
    careDetail.classList.add('is-changing');
    window.setTimeout(apply, 140);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectArea(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); selectArea(tabs[next], true); }
    });
  });
  careImage.style.objectPosition = areas[selected].position;

  /* Precarga las fotos del selector cuando la sección se acerca, no en el primer render. */
  function preloadAreas() {
    Object.values(areas).forEach(data => {
      const image = new Image();
      image.sizes = careImage.sizes;
      image.srcset = srcsetFor(data);
      image.src = `${IMAGES}${data.image}.webp`;
    });
  }
  if ('IntersectionObserver' in window) {
    const preloadObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { preloadAreas(); preloadObserver.disconnect(); }
    }, { rootMargin: '600px 0px' });
    preloadObserver.observe($('#cuidado'));
  } else preloadAreas();

  /* ---------- Diálogos ---------- */
  let previousOverflow = '';
  function showDialog(dialog, trigger) {
    setMenu(false);
    dialog.returnTarget = trigger;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
  }
  $$('dialog').forEach(dialog => {
    $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
    /* Cierre al pulsar el fondo: solo cuando el clic cae fuera de la caja. */
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
      if (outside) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.returnTarget && dialog.returnTarget.isConnected) dialog.returnTarget.focus();
    });
  });

  /* Privacidad: URL real si está configurada; en la demo, el texto se abre en la misma página. */
  const privacyLink = $('#privacy-link');
  let privacyUrl = '';
  try { const url = new URL(config.privacyUrl); if (url.protocol === 'https:') privacyUrl = url.href; } catch {}
  if (privacyUrl) {
    privacyLink.href = privacyUrl;
    privacyLink.target = '_blank';
    privacyLink.rel = 'noopener noreferrer';
  } else {
    privacyLink.addEventListener('click', event => {
      event.preventDefault();
      showDialog($('#privacy-dialog'), privacyLink);
    });
  }

  /* ---------- Solicitud de cita ---------- */
  const booking = $('#booking-dialog');
  const form = $('#booking-form');
  const result = $('#booking-result');
  const nameInput = $('#booking-name');
  const nameError = $('#booking-name-error');
  const sendLink = $('#whatsapp-send');
  const copyButton = $('#copy-message');
  const preparedMessage = $('#prepared-message');

  function setNameError(show) {
    nameError.hidden = !show;
    if (show) nameInput.setAttribute('aria-invalid', 'true'); else nameInput.removeAttribute('aria-invalid');
  }
  function showForm() {
    form.hidden = false;
    result.hidden = true;
    nameInput.focus();
  }

  $$('[data-book]').forEach(button => button.addEventListener('click', () => {
    setNameError(false);
    form.elements.area.value = button.closest('.care-panel') ? areas[selected].title : 'Quiero orientación para empezar';
    showDialog(booking, button);
    showForm();
  }));

  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = nameInput.value.trim().replace(/\s+/g, ' ');
    if (!name) { setNameError(true); nameInput.focus(); return; }
    const message = `Hola, soy ${name}. Me gustaría solicitar una cita en ${brand.toUpperCase()}. Me interesa: ${form.elements.area.value}. ¿Me comparten disponibilidad?`;
    preparedMessage.value = message;

    /* WhatsApp solo aparece con un número real configurado (10–15 dígitos). */
    const phone = String(config.whatsapp || '').replace(/\D/g, '');
    const configured = /^\d{10,15}$/.test(phone);
    sendLink.hidden = !configured;
    if (configured) sendLink.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    else sendLink.removeAttribute('href');

    $('#result-note').textContent = configured
      ? 'Tu mensaje está listo. Podrás revisarlo en WhatsApp antes de enviarlo. La cita aún debe confirmarse.'
      : 'Tu mensaje está listo para copiar. Esta demo no envía solicitudes ni confirma citas; falta conectar el contacto real del centro.';
    form.hidden = true;
    result.hidden = false;
    copyButton.textContent = 'Copiar mensaje';
    (configured ? sendLink : copyButton).focus();
  });
  nameInput.addEventListener('input', () => setNameError(false));

  copyButton.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(preparedMessage.value);
      copyButton.textContent = 'Mensaje copiado';
    } catch {
      preparedMessage.focus();
      preparedMessage.select();
      copyButton.textContent = 'Texto seleccionado: usa copiar';
    }
  });
  $('#edit-message').addEventListener('click', showForm);
})();
