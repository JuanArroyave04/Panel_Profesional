export function byId(id) {
  return document.getElementById(id);
}

export function formToObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function normalizeState(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

export function showErrors(errores) {
  const Swal = globalThis.Swal;
  if (!Swal) {
    alert(errores.join('\n'));
    return Promise.resolve();
  }

  return Swal.fire({
    icon: 'warning',
    title: 'Revisa la informacion',
    html: `<ul class="text-start mb-0">${errores.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul>`,
    confirmButtonText: 'Corregir datos',
  });
}

export function showSuccess(title, text = '') {
  const Swal = globalThis.Swal;
  if (!Swal) {
    alert([title, text].filter(Boolean).join('\n'));
    return Promise.resolve();
  }

  return Swal.fire({
    icon: 'success',
    title,
    text,
    timer: 1800,
    showConfirmButton: false,
  });
}

export function showApiError(error) {
  const Swal = globalThis.Swal;
  if (!Swal) {
    alert(`${error.message}. Verifica que JSON Server este activo en http://localhost:3001`);
    return Promise.resolve();
  }

  return Swal.fire({
    icon: 'error',
    title: 'No se pudo completar la accion',
    text: `${error.message}. Verifica que JSON Server este activo en http://localhost:3001`,
    confirmButtonText: 'Entendido',
  });
}

export function nextId(prefix, collection) {
  const numbers = collection
    .map((item) => String(item.id || '').replace(prefix, '').replace('-', ''))
    .map((value) => Number.parseInt(value, 10))
    .filter((value) => Number.isFinite(value));
  const next = numbers.length ? Math.max(...numbers) + 1 : 1;
  return `${prefix}-${String(next).padStart(3, '0')}`;
}
