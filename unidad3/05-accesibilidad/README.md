# 5. Evaluación de accesibilidad

Además de facilitar el registro, nuestro prototipo busca que personas con distintas capacidades puedan utilizarlo. Por esta razón, revisamos aspectos de accesibilidad tomando como referencia las WCAG 2.2, que organizan sus criterios en cuatro principios: perceptible, operable, comprensible y robusto (World Wide Web Consortium [W3C], 2023, como se citó en Méndez Alegría, 2026).

## 5.1. Técnicas utilizadas

Se aplicaron dos técnicas de revisión técnica: inspección manual de la estructura HTML y cálculo del contraste de colores definidos en CSS. También se incorporó la comprobación previa de la ayuda auditiva. La navegación completa por teclado, el aumento al 200 % y la compatibilidad con lectores de pantalla quedan pendientes de verificación en un navegador.

**Tabla 10**

| Pantalla / elemento | Inspección técnica | Resultado |
| --- | --- | --- |
| P3- Contacto | Etiquetas asociadas a campo; grupos de opciones con fielset y legend. | deEstructura favorable para tecnologías de asistencia. |
| P5- Contraseña | Campos asociados a etiquetas, requisitos y errores mediante aria-describedby. | Asociaciones presentes; su anuncio real debe verificarse. |
| P6- Condiciones | Casillas nativas con etiquetas desplegables mediante details y summary. | Controles adecuados para interacción por teclado; recorrido no verificado. |
| Estilos compartidos | Regla Focus-visible con contorno de 3px para botones principales, enlaces de acción, campos y summary. | Foco personalizado definido en codigo, visibilidad real pendiente. |
| P5, P6 y P7 | Prueba funcional previa al botón escuchar. | AC01/HA03: omite información relevante. |

Nota. La presencia de controles nativos y etiquetas es una fortaleza, pero no demuestra por sí sola que todo el formulario pueda completarse con TAB ni que funcione correctamente con un lector de pantalla. Por ello, no se declara conformidad total con WCAG.

## 5.2. Contraste de colores

Se revisaron las variables de color de base.css y los estilos de requisitos de contraseña de flujo3.css. Se calculó la relación de contraste mediante la luminancia relativa de cada par de colores. Como referencia se utilizó el nivel AA: 4,5:1 para texto normal y 3:1 para límites de controles cuando son necesarios para identificarlos.

**Tabla 11**

Contraste calculado a partir de los estilos del prototipo.

| Elemento | Texto / fondo | Relación | Referencia | Resultado |
| --- | --- | --- | --- | --- |
| Texto principal | #333333 / #FFFFFF | 12,63:1 | 4,5:1 | Cumple |
| Texto secundario | #666666 / #FFFFFF | 5,74:1 | 4,5:1 | Cumple |
| Requisito pendiente | #666666 / #F5F5F5 | 5,27:1 | 4,5:1 | Cumple |
| Aviso de error sobre fondo rosado | #C8102E / #FDECEE | 5,16:1 | 4,5:1 | Cumple |
| Requisito cumplido | #3D7B00 / #F5F5F5 | 4,78:1 | 4,5:1 | Cumple |
| Borde de campo | #8C8C8C / #FFFFFF | 3,36:1 | 3:1 | Cumple |

Los pares evaluados alcanzan el contraste mínimo correspondiente. El problema observado en los requisitos de contraseña (HA02) se relaciona con la claridad del estado visual y no con un incumplimiento del contraste de estos colores.

**Figura 7**

Evidencia de la revisión de accesibilidad.

![Figura 7](imagenes/figura-7.png)

Nota. Elaboración propia. Los resultados de contraste corresponden a los valores definidos en el código, no a una auditoría completa de todas las pantallas.

## 5.3. Hallazgos de accesibilidad

La limitación de la asistencia auditiva se registra como AC01 y corresponde al mismo problema HA03 de la evaluación heurística. No se contabiliza como un hallazgo adicional. Su corrección permitiría acceder a requisitos, errores y condiciones mediante la ayuda ofrecida por el propio prototipo. La revisión técnica no permite determinar todavía si existen otras barreras durante la navegación por teclado.
