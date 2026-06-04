# 03 - Comparacion antes y despues

| Correccion | Antes | Despues | Archivo modificado | Por que mejora el proyecto? |
|---|---|---|---|---|
| Validacion real de evidencia | evidencias/antes/bug-001.png | evidencias/despues/bug-001-despues.png | `src/js/validaciones.js` | Antes se podia registrar una evidencia vacia o sin ruta real. Despues el sistema exige rutas dentro de `evidencias/` y archivos de imagen validos, lo que fortalece la trazabilidad. |
| Confirmacion antes de eliminar bugs | evidencias/antes/bug-002.png | evidencias/despues/bug-002-despues.png | `src/js/qa.js` | Antes el bug se eliminaba inmediatamente. Despues se solicita confirmacion con SweetAlert2, evitando perdida accidental de registros importantes. |
| Estados visuales consistentes | evidencias/antes/bug-003.png | evidencias/despues/bug-003-despues.png | `src/js/utils.js`, `src/js/qa.js`, `src/css/styles.css` | Antes los estados con espacios generaban clases poco confiables. Despues se normalizan clases, se usan badges legibles y se mejora el contraste. |
| Rediseño profesional de la interfaz | evidencias/antes/bug-004.png | evidencias/despues/bug-004-despues.png | `src/js/app.js`, `src/css/styles.css` | Antes la web era correcta pero simple. Despues presenta un hero profesional, imagen real, metricas, dashboard, formularios y responsive mas claro para defensa final. |

## Justificacion general

Las correcciones no fueron solo esteticas. Se mejoro la calidad funcional del proyecto mediante validaciones, confirmaciones y proteccion de datos. Tambien se mejoro la calidad comunicativa porque ahora la interfaz permite explicar el estado de QA con metricas, progreso y evidencias. Esto hace que el proyecto sea mas facil de evaluar, defender y mantener.
