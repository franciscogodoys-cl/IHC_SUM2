// Flujo 3 (P5 a P8), Eduardo Jaque
// La clave nunca se guarda, solo se marca como creada

const Flujo3 = (() => {
  const REGLAS = {
    largo: v => v.length >= 8,
    numero: v => /\d/.test(v),
    mayuscula: v => /[A-ZÁÉÍÓÚÑ]/.test(v),
    minuscula: v => /[a-záéíóúñ]/.test(v),
    espacios: v => v.length > 0 && !/\s/.test(v),
  };

  function exigirPasoPrevio(paso, destino) {
    if ((App.leer().pasoCompletado || 0) < paso) { window.location.href = destino; return false; }
    return true;
  }

  function botonesVer() {
    document.querySelectorAll('[data-ver]').forEach(b => {
      b.addEventListener('click', () => {
        const input = document.getElementById(b.dataset.ver);
        const visible = input.type === 'text';
        input.type = visible ? 'password' : 'text';
        b.setAttribute('aria-pressed', String(!visible));
        b.textContent = visible ? '👁 Ver' : '👁 Ocultar';
      });
    });
  }

  function pantallaClave() {
    App.iniciar({ paso: 4 });
    if (!exigirPasoPrevio(3, '../flujo2-contacto-verificacion/p4-verificar-celular.html')) return;
    botonesVer();

    const clave = document.getElementById('clave');
    const repetida = document.getElementById('clave-repetida');
    const items = document.querySelectorAll('#requisitos [data-regla]');

    const etiquetas = new Map([...items].map(li => [li, li.textContent]));
    let intento = false;
    const coincidencia = document.getElementById('estado-coincidencia');
    const errorClave = () => {
      if (!clave.value) return 'Falta crear tu clave.';
      const pendientes = [...items].filter(li => !REGLAS[li.dataset.regla](clave.value));
      return pendientes.length ? `A tu clave le falta: ${pendientes.map(li => etiquetas.get(li).toLowerCase()).join(', ')}.` : null;
    };
    const errorRepetida = () => {
      if (!repetida.value) return 'Escribe la clave otra vez para confirmar que la recuerdas.';
      if (repetida.value !== clave.value) return 'Las claves no coinciden. Escríbela nuevamente.';
      return null;
    };
    const estadoCampo = (input, error, valido, mostrarError) => {
      if (error && mostrarError) App.marcarError(input, error);
      else {
        App.limpiarError(input);
        input.closest('.campo').classList.toggle('ok', valido);
      }
    };
    const revisar = () => {
      items.forEach(li => {
        const cumple = REGLAS[li.dataset.regla](clave.value);
        li.classList.toggle('cumple', cumple);
        li.classList.toggle('falta', !cumple && (intento || clave.value.length > 0));
        li.textContent = etiquetas.get(li) + (cumple ? ' (listo)' : (intento || clave.value.length > 0) ? ' (falta)' : '');
      });
      const error1 = errorClave();
      const error2 = errorRepetida();
      const valida = !error1;
      const coinciden = !error2;
      estadoCampo(clave, error1, valida, intento || clave.value.length > 0);
      estadoCampo(repetida, error2, valida && coinciden, intento || repetida.value.length > 0);
      coincidencia.classList.toggle('coincidencia-ok', valida && coinciden);
      coincidencia.classList.toggle('coincidencia-pendiente', !valida && coinciden);
      coincidencia.textContent = coinciden ? (valida ? '✓ ¡Listo! Tu clave cumple los requisitos y ambas coinciden.' : 'Las claves coinciden, pero todavía faltan requisitos.') : '';
    };
    clave.addEventListener('input', revisar);
    repetida.addEventListener('input', revisar);
    App.agregarAudio(document.getElementById('requisitos'), 'Escuchar requisitos', () => [...items].map(li => li.textContent).join('. '));

    document.getElementById('form-clave').addEventListener('submit', e => {
      e.preventDefault();
      intento = true; revisar();
      if (errorClave() || errorRepetida()) {
        (errorClave() ? clave : repetida).focus();
        return;
      }
      App.guardar({ claveCreada: true, pasoCompletado: Math.max(4, App.leer().pasoCompletado || 0) });
      clave.value = repetida.value = '';
      if (App.enEdicion()) return App.volverRevision();
      window.location.href = 'p6-condiciones.html';
    });
  }

  function pantallaCondiciones() {
    App.iniciar({ paso: 5 });
    if (!exigirPasoPrevio(4, 'p5-clave.html')) return;
    const datos = App.leer();
    const obligatoria = document.getElementById('acepta-condiciones');
    const ofertas = document.getElementById('acepta-ofertas');
    const error = document.getElementById('error-condiciones');
    App.agregarAudio(document.querySelector('details.ayuda'), 'Escuchar condiciones y opciones', () => document.querySelector('details.ayuda p').textContent + '. ' + document.querySelector('label[for=acepta-ofertas]').textContent);
    obligatoria.checked = !!datos.aceptaCondiciones;
    ofertas.checked = !!datos.aceptaOfertas;
    obligatoria.addEventListener('change', () => { if (obligatoria.checked) error.hidden = true; });

    document.getElementById('form-condiciones').addEventListener('submit', e => {
      e.preventDefault();
      if (!obligatoria.checked) {
        error.hidden = false;
        obligatoria.focus();
        return;
      }
      App.guardar({ aceptaCondiciones: true, aceptaOfertas: ofertas.checked, pasoCompletado: 5 });
      window.location.href = 'p7-revision.html';
    });
  }

  // Llena los elementos data-dato con los datos de la sesion
  function rellenar(datos) {
    const porWhatsapp = datos.canal === 'whatsapp';
    const extra = {
      nombreCompleto: `${datos.nombre || ''} ${datos.apellidos || ''}`.trim(),
      celularCompleto: datos.celular ? `+56 9 ${datos.celular}${datos.celularVerificado ? ' (confirmado)' : ''}` : '',
      correoTexto: datos.correo ? `${datos.correo} (por confirmar)` : 'No ingresado',
      canalTexto: porWhatsapp ? 'Por WhatsApp' : 'Por correo electrónico',
      ofertas: datos.aceptaOfertas ? 'Sí, quiero recibirlas' : 'No',
      mensajeCanal: porWhatsapp
        ? 'Tus boletas y avisos de compra te llegarán por WhatsApp, desde la cuenta oficial verificada de la tienda. Nunca te pediremos tu clave por ese medio.'
        : 'Tus boletas y avisos de compra te llegarán a tu correo electrónico.',
      mensajeCorreo: datos.correo
        ? 'También te enviamos un enlace a tu correo para confirmarlo cuando puedas. Tu cuenta ya funciona aunque todavía no lo confirmes.'
        : '',
    };
    document.querySelectorAll('[data-dato]').forEach(el => {
      el.textContent = extra[el.dataset.dato] ?? datos[el.dataset.dato] ?? '';
      if (el.matches('p') && !el.textContent) el.hidden = true;
    });
  }

  function pantallaRevision() {
    App.iniciar();
    if (!exigirPasoPrevio(5, 'p6-condiciones.html')) return;
    if (!App.leer().celularVerificado) { location.href = '../flujo2-contacto-verificacion/p4-verificar-celular.html'; return; }
    rellenar(App.leer());
    document.querySelectorAll('.resumen').forEach(seccion => App.agregarAudio(seccion, 'Escuchar ' + seccion.querySelector('h2').textContent.toLowerCase(), () => seccion.querySelector('h2').textContent + '. ' + (seccion.querySelector('dl, p')?.innerText || '')));
    document.getElementById('crear-cuenta').addEventListener('click', () => {
      App.guardar({ cuentaCreada: true });
      window.location.href = 'p8-confirmacion.html';
    });
  }

  function pantallaConfirmacion() {
    App.iniciar();
    const datos = App.leer();
    if (!datos.cuentaCreada) { window.location.href = 'p7-revision.html'; return; }
    rellenar(datos);
    // Borra los datos de prueba al salir
    document.getElementById('ir-a-comprar').addEventListener('click', () => App.borrar());
  }

  return { pantallaClave, pantallaCondiciones, pantallaRevision, pantallaConfirmacion };
})();
