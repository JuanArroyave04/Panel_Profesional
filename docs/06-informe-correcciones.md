# 06 - Informe de correcciones aplicadas

## 1. Resumen del proyecto

- **Nombre del proyecto:** Semana 16 - QA, retroalimentacion y mejora continua
- **Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Grupo:** Mañana
- **Fecha:** 04 de junio de 2026

Este proyecto permite registrar bugs, coevaluaciones, checklist y mejoras finales usando una aplicacion web con Vite y JSON Server. El objetivo de la intervencion fue completar la actividad de QA final, corregir puntos pendientes, mejorar la interfaz y documentar evidencias para Moodle.

## 2. Errores mas importantes detectados

1. La validacion de evidencia era incompleta y permitia rutas vacias o poco confiables.
2. La eliminacion de bugs no solicitaba confirmacion al usuario.
3. Los estados visuales no estaban normalizados y podian generar clases inconsistentes.
4. La interfaz necesitaba mayor calidad visual, responsive y claridad para exposicion.

## 3. Correcciones aplicadas

| Error | Correccion | Archivo modificado | Evidencia |
|---|---|---|---|
| Evidencia sin validacion estricta | Se agrego patron de ruta para aceptar solo evidencias organizadas en carpetas oficiales. | `src/js/validaciones.js` | evidencias/despues/bug-001-despues.png |
| Eliminacion sin confirmacion | Se agrego modal de confirmacion con SweetAlert2 antes de llamar a `deleteBug`. | `src/js/qa.js` | evidencias/despues/bug-002-despues.png |
| Estados CSS inconsistentes | Se agrego `normalizeState()` y badges para prioridades y estados. | `src/js/utils.js`, `src/js/qa.js`, `src/css/styles.css` | evidencias/despues/bug-003-despues.png |
| Presentacion visual basica | Se rediseño la interfaz con hero, imagen real, metricas ampliadas, barra de progreso, tarjetas y responsive. | `src/js/app.js`, `src/css/styles.css`, `src/js/dashboard.js` | evidencias/despues/bug-004-despues.png |

## 4. Decisiones tecnicas tomadas

Se mantuvo la arquitectura modular existente para no romper el flujo del proyecto. Las validaciones quedaron en `validaciones.js`, la comunicacion con JSON Server en `api.js`, el renderizado y eventos en `qa.js`, las metricas en `dashboard.js` y la presentacion visual en `styles.css`. Esta separacion mejora la mantenibilidad porque cada archivo conserva una responsabilidad clara.

La confirmacion de eliminacion se implemento con SweetAlert2 porque el proyecto ya usa esta libreria y permite una experiencia visual coherente. La validacion de evidencia usa expresion regular porque el taller exige rutas de capturas organizadas y no simplemente texto libre. El rediseño responsive se hizo sin agregar dependencias nuevas, evitando aumentar complejidad innecesaria.

## 5. Resultado final

El proyecto queda mas completo, profesional y defendible. La aplicacion muestra metricas, registra bugs con evidencia, permite coevaluacion, organiza mejoras y presenta un checklist final. Los documentos principales fueron completados y las evidencias quedaron organizadas en carpetas. El codigo fue validado con `npm run check` y `npm run build`.

## 6. Preparacion para exposicion

Durante la exposicion se puede iniciar mostrando el dashboard, explicar los bugs detectados, abrir la tabla de registros, mostrar la confirmacion de eliminacion, presentar el plan de mejora y cerrar con el checklist. Las evidencias permiten demostrar que no solo se modifico el diseño, sino que se corrigieron problemas reales de validacion, usabilidad, documentacion y calidad tecnica.
