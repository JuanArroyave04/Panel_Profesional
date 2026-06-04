# 09 - Preguntas para defensa del proyecto

## 1. Que problema resuelve tu proyecto?

El proyecto ayuda a organizar la revision final de calidad de una aplicacion web. Permite registrar bugs, documentar correcciones, recibir retroalimentacion, controlar checklist y justificar mejoras futuras antes de entregar en Moodle.

## 2. Cual es la funcionalidad principal?

La funcionalidad principal es el registro y seguimiento de bugs priorizados. Cada registro incluye ID, descripcion, area QA, prioridad, estado, archivo modificado, ruta de evidencia y correccion aplicada.

## 3. Que tecnologias usaste y por que?

Se uso Vite para ejecutar el frontend localmente, JSON Server para simular una base de datos, Bootstrap para componentes responsive, Bootstrap Icons para iconografia, SweetAlert2 para alertas profesionales y Chart.js para visualizar bugs por prioridad.

## 4. Como comprobaste que JSON Server funciona?

Se ejecuto el servicio en `http://localhost:3001` y se verifico el endpoint `/bugs`. La evidencia quedo registrada en `evidencias/json-server/captura-04-json-server-bugs.png`.

## 5. Que bug fue mas importante y como lo corregiste?

El bug mas importante fue la eliminacion sin confirmacion, porque podia borrar registros de QA por accidente. Se corrigio agregando un modal de confirmacion con SweetAlert2 antes de ejecutar `deleteBug(id)`.

## 6. Que evidencia demuestra que aplicaste correcciones?

Las evidencias principales son `evidencias/despues/bug-001-despues.png`, `evidencias/despues/bug-002-despues.png`, `evidencias/despues/bug-003-despues.png` y `evidencias/despues/bug-004-despues.png`, ademas de los documentos completados en `docs/`.

## 7. Que retroalimentacion recibiste?

La coevaluacion indico que el proyecto tenia buena estructura modular, pero necesitaba fortalecer validaciones, acciones destructivas, documentacion y presentacion visual. Esa retroalimentacion se aplico directamente en el codigo y en los documentos.

## 8. Que mejora futura implementarias primero?

Implementaria filtros por prioridad y estado, porque permiten revisar primero los bugs de mayor impacto y hacen que el dashboard sea mas util cuando existan muchos registros.

## 9. Como mejoraste la usabilidad o la claridad del proyecto?

Se mejoro la usabilidad agregando confirmacion antes de eliminar, validaciones mas claras, badges de estado, dashboard con progreso QA, formularios mas legibles y diseño responsive para movil y escritorio.

## 10. Que aprendiste del proceso de QA y mejora continua?

Aprendimos que una entrega final no se basa solo en que el proyecto abra, sino en demostrar que fue revisado, probado, corregido y documentado. QA permite defender mejor las decisiones tecnicas y mostrar evidencias verificables.
