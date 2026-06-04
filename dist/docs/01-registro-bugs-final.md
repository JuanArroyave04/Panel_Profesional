# 01 - Registro de bugs final

**Estudiantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman  
**Grupo:** Mañana  
**Fecha:** 04 de junio de 2026  
**Proyecto:** Semana 16 - QA, retroalimentacion y mejora continua

## Registro priorizado

| ID | Error encontrado | Area | Prioridad | Evidencia antes | Correccion aplicada | Archivo modificado | Estado |
|---|---|---|---|---|---|---|---|
| BUG-001 | El formulario permitia registrar bugs con evidencias vacias, rutas inventadas o archivos sin extension valida. | Validacion | Alta | evidencias/antes/bug-001.png | Se agrego validacion con expresion regular para aceptar solo rutas dentro de `evidencias/` y extensiones `.png`, `.jpg`, `.jpeg` o `.webp`. | `src/js/validaciones.js` | Corregido |
| BUG-002 | El boton eliminar borraba un bug sin pedir confirmacion, lo que podia causar perdida accidental de informacion. | Usabilidad | Alta | evidencias/antes/bug-002.png | Se agrego confirmacion con SweetAlert2 antes de ejecutar la eliminacion del registro. | `src/js/qa.js` | Corregido |
| BUG-003 | Los estados con espacios, como "En revision", generaban clases CSS inconsistentes y estados visuales poco claros. | Accesibilidad | Media | evidencias/antes/bug-003.png | Se creo normalizacion de clases CSS para estados y prioridades, evitando selectores rotos y mejorando contraste visual. | `src/js/utils.js`, `src/js/qa.js`, `src/css/styles.css` | Corregido |
| BUG-004 | La interfaz era funcional, pero no tenia apariencia suficientemente profesional para una entrega final. | Responsive | Media | evidencias/antes/bug-004.png | Se rediseñaron hero, tarjetas, metricas, formularios, tabla, dashboard, checklist y vista movil usando una imagen real relacionada con trabajo tecnico colaborativo. | `src/js/app.js`, `src/css/styles.css` | Corregido |

## Reflexion breve

El bug mas importante fue el BUG-002 porque afectaba una accion destructiva. Eliminar informacion sin confirmacion puede hacer que el estudiante pierda registros de QA, evidencias y trazabilidad de correcciones. La solucion aplicada con SweetAlert2 mejora la seguridad de uso, obliga al usuario a confirmar la accion y hace que la experiencia sea mas profesional. Tambien fue clave corregir la validacion de evidencias, porque el taller exige demostrar correcciones reales mediante capturas organizadas. Sin una ruta valida de evidencia, el registro de bugs queda incompleto y dificil de defender ante el docente.
