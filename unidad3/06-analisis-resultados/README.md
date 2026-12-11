# 6. Análisis cualitativo y cuantitativo

> **Alcance:** Las frecuencias proceden de escenarios simulados; las severidades de la inspección heurística.

Una vez reunidos los resultados, agrupamos los problemas que comparten características para entender mejor dónde se concentran las dificultades. El análisis cualitativo ayuda a identificar patrones y el cuantitativo permite resumirlos mediante frecuencias y otras medidas descriptivas (Goodman et al., 2012; Albert & Tullis, 2013, como se citaron en Méndez Alegría, 2026).

## 6.1. Análisis cualitativo

**Tabla 12**

Agrupación de los hallazgos por tipo de dificultad.

| Categoría | Códigos | Interpretación |
| --- | --- | --- |
| Ingreso de datos | HA01 | El campo de celular puede alterar el número pegado. |
| Retroalimentación visual | HA02, HA05 | Los indicadores pueden dificultar la interpretación del estado de la contraseña. |
| Asistencia y accesibilidad | HA03 / AC01 | La ayuda auditiva no cubre toda la información necesaria. |
| Navegación y eficiencia | HA04 | Corregir un dato implica repetir etapas que ya estaban completadas. |

Los problemas se concentran en funcionalidades que ya existen, pero que pueden mejorar su comportamiento. No es necesario cambiar por completo el registro guiado; resulta más conveniente ajustar las validaciones, la ayuda y la edición de datos.

## 6.2. Análisis cuantitativo

Se calculó la frecuencia de cada hallazgo dentro de los cinco perfiles hipotéticos del ejercicio. Cada perfil se cuenta una sola vez por problema, aunque este se presente en más de una pantalla. La frecuencia porcentual corresponde a la cantidad de perfiles afectados dividida por cinco y multiplicada por 100.

**Tabla 13**

Frecuencia y severidad de los hallazgos.

| ID | Hallazgo | Perfiles | Frecuencia | Severidad |
| --- | --- | --- | --- | --- |
| HA01 | Formato del celular | U01 | 1 (20 %) | 2 |
| HA02 | Requisitos de contraseña | U01, U04 | 2 (40 %) | 2 |
| HA03 / AC01 | Asistencia auditiva | U04 | 1 (20 %) | 3 |
| HA04 | Repetición del registro | U03 | 1 (20 %) | 3 |
| HA05 | Confirmación de contraseña | U02 | 1 (20 %) | 1 |

HA02 presenta la mayor frecuencia hipotética. HA03 y HA04 tienen menor frecuencia, pero una severidad mayor por su posible efecto sobre la autonomía y el tiempo de registro. Estas frecuencias no representan observaciones de usuarios reales.

## 6.3. Distribución según severidad

**Tabla 14**

Distribución de los cinco hallazgos únicos.

| Severidad | Cantidad | Porcentaje |
| --- | --- | --- |
| 1 – Cosmético | 1 | 20 % |
| 2 – Menor | 2 | 40 % |
| 3 – Mayor | 2 | 40 % |
| 4 – Crítico | 0 | 0 % |
| Total | 5 | 100 % |

Dos de los cinco hallazgos son mayores, dos son menores y uno es cosmético. No se identificaron problemas críticos en las comprobaciones realizadas. La distribución permite entender la gravedad de los problemas detectados sin confundirla con su frecuencia.

**Figura 8**

Frecuencia de los hallazgos de usabilidad.

![Figura 8](imagenes/figura-8.png)

Nota. Elaboración propia a partir de escenarios simulados.

**Figura 9**

Distribución de hallazgos según severidad.

![Figura 9](imagenes/figura-9.png)

Nota. Elaboración propia a partir de las valoraciones heurísticas.

En el ejercicio se obtiene un 80 % de éxito autónomo, un tiempo medio de 4 minutos y 32 segundos y un SEQ de 5,2 sobre 7. El caso U04 concentra dificultades de comprensión y asistencia, por lo que es útil como escenario para orientar mejoras, sin atribuirle valor de evidencia empírica.
