export function limpiarTexto(value) {
  return String(value || '').trim();
}

const evidenciaPattern = /^evidencias\/(antes|despues|consola|json-server|responsive|coevaluacion|plan-mejora)\/[a-z0-9._-]+\.(png|jpg|jpeg|webp)$/i;
const areasPermitidas = [
  'Funcionalidad',
  'Validacion',
  'JSON Server',
  'Usabilidad',
  'Accesibilidad',
  'Documentacion',
  'Exposicion',
  'Rendimiento',
  'Responsive',
];

export function validarBug(formData) {
  const errores = [];
  const titulo = limpiarTexto(formData.titulo);
  const area = limpiarTexto(formData.area);
  const prioridad = limpiarTexto(formData.prioridad);
  const evidencia = limpiarTexto(formData.evidencia);
  const correccion = limpiarTexto(formData.correccion);
  const archivo = limpiarTexto(formData.archivo);

  if (titulo.length < 12) {
    errores.push('Describe el error con minimo 12 caracteres para que el registro sea claro.');
  }

  if (!area) {
    errores.push('Selecciona el area del bug.');
  } else if (!areasPermitidas.includes(area)) {
    errores.push('Selecciona un area QA valida del listado.');
  }

  if (!['Alta', 'Media', 'Baja'].includes(prioridad)) {
    errores.push('Selecciona una prioridad valida: Alta, Media o Baja.');
  }

  if (!archivo || !archivo.includes('/')) {
    errores.push('Indica el archivo o seccion modificada usando una ruta clara, por ejemplo src/js/validaciones.js.');
  }

  if (!evidenciaPattern.test(evidencia)) {
    errores.push('La evidencia debe ser una ruta real del proyecto, por ejemplo evidencias/antes/bug-004.png.');
  }

  if (correccion.length < 20) {
    errores.push('Explica la correccion aplicada o propuesta con minimo 20 caracteres.');
  }

  return errores;
}

export function validarCoevaluacion(formData) {
  const errores = [];
  if (limpiarTexto(formData.revisor).length < 3) errores.push('Escribe el nombre del revisor o equipo.');
  if (limpiarTexto(formData.proyectoRevisado).length < 5) errores.push('Indica el proyecto revisado.');
  if (limpiarTexto(formData.fortaleza).length < 20) errores.push('La fortaleza debe ser mas especifica y tecnica.');
  if (limpiarTexto(formData.mejora).length < 20) errores.push('La recomendacion de mejora debe ser mas especifica y accionable.');
  return errores;
}

export function validarMejora(formData) {
  const errores = [];
  if (limpiarTexto(formData.titulo).length < 8) errores.push('Escribe un titulo de mejora mas claro.');
  if (!['Alta', 'Media', 'Baja'].includes(limpiarTexto(formData.prioridad))) errores.push('Selecciona la prioridad.');
  if (limpiarTexto(formData.justificacion).length < 25) errores.push('Justifica mejor la mejora propuesta.');
  if (limpiarTexto(formData.implementacion).length < 25) errores.push('Explica con mas detalle como se podria implementar.');
  return errores;
}
