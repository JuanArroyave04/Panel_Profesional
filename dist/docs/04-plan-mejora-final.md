# 04 - Plan de mejora final

| Mejora propuesta | Problema o necesidad que atiende | Prioridad | Como se implementaria? | Beneficio esperado |
|---|---|---|---|---|
| Exportar reporte de QA a CSV o PDF | El docente o equipo puede necesitar revisar resultados sin abrir la aplicacion. | Media | Crear una funcion que lea `bugs`, `mejoras`, `checklist` y `coevaluaciones` desde JSON Server y genere un archivo descargable. | Facilita entrega, revision y respaldo documental. |
| Agregar filtros por prioridad y estado | Cuando hay muchos bugs, la tabla puede volverse dificil de analizar. | Alta | Crear selects de filtro y aplicar `filter()` sobre `state.bugs` antes del renderizado. | Permite priorizar bugs criticos y preparar mejor la exposicion. |
| Agregar evidencia antes y despues en el mismo registro | El registro actual usa una sola ruta de evidencia. | Media | Ampliar el modelo de bug con `evidenciaAntes` y `evidenciaDespues`, y ajustar formulario y tabla. | Mejora la trazabilidad de cada correccion aplicada. |
| Agregar busqueda por texto | La tabla puede crecer con muchos registros. | Baja | Agregar un campo de busqueda que compare texto contra ID, titulo, area, archivo y estado. | Reduce tiempo de revision y mejora usabilidad. |
| Incorporar modo oscuro institucional | La exposicion puede hacerse en proyectores o ambientes con poca luz. | Baja | Crear variables CSS para tema oscuro y un boton que alterne clase en `body`. | Mejora experiencia visual y accesibilidad. |

## Mejora mas importante

La mejora mas importante seria agregar filtros por prioridad y estado. En un proceso QA real no todos los bugs se atienden al mismo tiempo. Primero se revisan los de prioridad alta, luego los medianos y por ultimo los detalles menores. Con filtros, el equipo podria concentrarse en errores criticos, explicar mejor el avance del proyecto y demostrar una metodologia mas profesional durante la exposicion final.
