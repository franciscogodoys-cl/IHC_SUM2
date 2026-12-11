# Prototipo V2 — Unidad 3

Copia del prototipo original, con cambios HA01–HA05. Solo simulación académica: no envía datos ni guarda contraseñas. Usa datos ficticios. La sesión V2 tiene su propia clave de almacenamiento.

## Ejecutar
Desde esta carpeta: `python -m http.server 8000` y abrir `http://localhost:8000/`. Alternativamente usar Live Server en VS Code.

## Cambios
- HA01: normalización de números chilenos completos y rechazo de longitud incorrecta.
- HA02: estados de requisitos con texto y símbolos.
- HA03: audio contextual de errores visibles, requisitos, condiciones y resumen; lectura voluntaria, sin contraseñas ni códigos.
- HA04: edición desde revisión y retorno directo; si cambia el celular se exige nueva verificación simulada.
- HA05: mensaje explícito de coincidencia, separado de la validez de la clave.

## Verificación
Comprobación sintáctica de JavaScript y rutas locales. La prueba interactiva automatizada no pudo ejecutarse porque el navegador del entorno bloqueó la navegación. Pendiente comprobar el flujo completo y el audio en un navegador real.

## Ajustes posteriores a la primera revisión funcional
- M01: borde verde al cumplir todos los requisitos de clave.
- M02: confirmación verde únicamente si la clave es válida y coincide.
- M03: mensaje positivo cuando ambas condiciones se cumplen.
- M04: confirmación neutra y aviso de requisitos pendientes si coinciden pero son inválidas.
- Los mensajes de error se actualizan al escribir y se mantiene el audio contextual.
