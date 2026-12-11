// Base compartida del prototipo, no envia datos a ningun servidor

const App = (() => {
  const CLAVE_ESTADO = 'registroGuiadoDemoV2';
  const CAMPOS_PROHIBIDOS = ['clave', 'claveRepetida']; // nunca se guardan

  // Estado de prueba en sessionStorage
  function leer() {
    try { return JSON.parse(sessionStorage.getItem(CLAVE_ESTADO)) || {}; }
    catch { return {}; }
  }

  function guardar(datos) {
    const limpio = { ...leer(), ...datos };
    CAMPOS_PROHIBIDOS.forEach(c => delete limpio[c]);
    sessionStorage.setItem(CLAVE_ESTADO, JSON.stringify(limpio));
    return limpio;
  }

  function borrar() { sessionStorage.removeItem(CLAVE_ESTADO); }

  // Agrega banner, encabezado y nota al pie
  function avisoAcademico() {
    const aviso = document.createElement('div');
    aviso.className = 'aviso-academico';
    aviso.setAttribute('role', 'note');
    aviso.innerHTML = '<strong>Sumativa N3 · Versión 2</strong> F. Godoy / C. Vallejos / E. Jaque';
    document.body.prepend(aviso);

    // La vista del iPad no lleva este encabezado
    if (!document.body.classList.contains('vista-ipad')) {
      const encabezado = document.createElement('div');
      encabezado.className = 'encabezado-sitio';
      encabezado.textContent = 'Crea tu cuenta';
      aviso.after(encabezado);
    }

    const nota = document.createElement('p');
    nota.className = 'nota-prototipo';
    nota.textContent = 'Prototipo de uso local';
    document.querySelector('main')?.after(nota);
  }

  function progreso(paso, total = 5) {
    const cont = document.querySelector('[data-progreso]');
    if (!cont || !paso) return;
    const segmentos = Array.from({ length: total }, (_, i) => {
      const n = i + 1;
      const clase = n < paso ? 'hecho' : n === paso ? 'actual' : '';
      return `<span class="${clase}"></span>`;
    }).join('');
    cont.className = 'progreso';
    cont.innerHTML = `<p class="progreso-texto">Paso ${paso} de ${total}</p>
      <div class="progreso-barra" aria-hidden="true">${segmentos}</div>`;
  }

  let ultimoAudio = null;
  // Lee en voz alta el bloque data-escuchar
  function escuchar(boton, textoPersonalizado) {
    if (!('speechSynthesis' in window)) {
      boton.textContent = 'Audio no disponible en este navegador';
      return;
    }
    if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); if (boton === ultimoAudio) { ultimoAudio = null; return; } }
    ultimoAudio = boton;
    const texto = textoPersonalizado || document.querySelector('[data-escuchar]')?.innerText || document.querySelector('main').innerText;
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = 'es-CL';
    voz.rate = 0.9;
    speechSynthesis.speak(voz);
  }

  function marcarError(input, mensaje) {
    const caja = input.closest('.campo');
    const msg = caja.querySelector('.mensaje-error');
    msg.textContent = mensaje;
    input.setAttribute('aria-invalid', 'true');
    caja.classList.remove('ok');
  }

  function limpiarError(input) {
    input.closest('.campo').querySelector('.mensaje-error').textContent = '';
    input.removeAttribute('aria-invalid');
    input.closest('.campo').classList.add('ok');
  }

  // Recibe reglas {input, validar} y deja el foco en el primer error
  function validar(reglas) {
    let primerError = null;
    for (const { input, validar } of reglas) {
      const mensaje = validar(input.value.trim());
      if (mensaje) { marcarError(input, mensaje); primerError ??= input; }
      else limpiarError(input);
    }
    if (primerError) primerError.focus();
    return !primerError;
  }

  function agregarAudio(objetivo, etiqueta, obtenerTexto, condicionado = false) {
    const boton = document.createElement('button');
    boton.type = 'button'; boton.className = 'enlace-boton audio-contextual';
    boton.textContent = '🔊 ' + etiqueta;
    if (condicionado) boton.hidden = true;
    boton.addEventListener('click', () => escuchar(boton, obtenerTexto()));
    objetivo.after(boton);
    if (condicionado) {
      const actualizar = () => { const ocultar = !objetivo.textContent.trim() || objetivo.getClientRects().length === 0 || getComputedStyle(objetivo).display === 'none'; if (boton.hidden !== ocultar) boton.hidden = ocultar; };
      new MutationObserver(actualizar).observe(document.querySelector('main'), {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['aria-invalid','hidden','style','class']});
      actualizar();
    }
    return boton;
  }
  function enEdicion() { return new URLSearchParams(location.search).get('editar') === '1' && (leer().pasoCompletado || 0) >= 5; }
  function volverRevision() { location.href = '../flujo3-clave-cierre/p7-revision.html'; }
  // Se llama al cargar cada pantalla
  function iniciar({ paso } = {}) {
    avisoAcademico();
    progreso(paso);
    document.querySelectorAll('[data-volver]').forEach(b =>
      b.addEventListener('click', () => history.back()));
    document.querySelectorAll('[data-boton-escuchar]').forEach(b =>
      b.addEventListener('click', () => escuchar(b)));
    document.querySelectorAll('.mensaje-error, .alerta-error').forEach(el => agregarAudio(el, 'Escuchar error', () => el.textContent.trim(), true));
    if (enEdicion()) {
      document.querySelectorAll('button[type=submit]').forEach(b => b.textContent = 'Guardar cambios');
      document.querySelectorAll('[data-volver]').forEach(b => { b.textContent = '← Cancelar edición'; b.addEventListener('click', e => { e.stopImmediatePropagation(); volverRevision(); }, true); });
    }
    window.addEventListener('pagehide', () => window.speechSynthesis?.cancel());
    // Los formularios se manejan con JS y nunca se envian
    document.querySelectorAll('form').forEach(f => f.setAttribute('novalidate', ''));
  }

  return { leer, guardar, borrar, iniciar, validar, marcarError, limpiarError, agregarAudio, enEdicion, volverRevision };
})();
