import {
  createBug,
  createCoevaluacion,
  createMejora,
  deleteBug,
  getBugs,
  getChecklist,
  getCoevaluaciones,
  getMejoras,
  updateBug,
  updateChecklistItem,
} from './api.js';
import { renderDashboard } from './dashboard.js';
import { validarBug, validarCoevaluacion, validarMejora } from './validaciones.js';
import { escapeHtml, formToObject, nextId, normalizeState, showApiError, showErrors, showSuccess } from './utils.js';

let state = {
  bugs: [],
  mejoras: [],
  coevaluaciones: [],
  checklist: [],
};

export async function loadData() {
  try {
    const [bugs, mejoras, coevaluaciones, checklist] = await Promise.all([
      getBugs(),
      getMejoras(),
      getCoevaluaciones(),
      getChecklist(),
    ]);
    state = { bugs, mejoras, coevaluaciones, checklist };
    renderAll();
  } catch (error) {
    showApiError(error);
  }
}

function renderAll() {
  renderBugs();
  renderMejoras();
  renderCoevaluaciones();
  renderChecklist();
  renderDashboard(state.bugs, state.mejoras, state.coevaluaciones);
}

function prioridadBadge(prioridad) {
  return `<span class="badge priority-badge priority-${normalizeState(prioridad)}">${escapeHtml(prioridad)}</span>`;
}

function estadoBadge(estado) {
  return `<span class="status-badge status-${normalizeState(estado)}">${escapeHtml(estado)}</span>`;
}

function renderEmpty(container, message) {
  container.innerHTML = `<div class="empty-state"><i class="bi bi-inbox"></i><p>${escapeHtml(message)}</p></div>`;
}

function renderBugs() {
  const tbody = document.getElementById('bugs-tbody');
  if (!state.bugs.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="text-center py-4 text-muted">Aun no hay bugs registrados.</td></tr>';
    return;
  }

  tbody.innerHTML = state.bugs
    .map((bug) => `
      <tr>
        <td><strong>${escapeHtml(bug.id)}</strong></td>
        <td>
          <span class="fw-semibold">${escapeHtml(bug.titulo)}</span><br>
          <small class="text-muted">${escapeHtml(bug.evidencia || 'Sin evidencia')}</small>
        </td>
        <td>${escapeHtml(bug.area)}</td>
        <td>${prioridadBadge(bug.prioridad)}</td>
        <td>${estadoBadge(bug.estado)}</td>
        <td><code>${escapeHtml(bug.archivo || 'No definido')}</code></td>
        <td class="text-nowrap">
          <button class="btn btn-sm btn-outline-success" data-action="fix" data-id="${escapeHtml(bug.id)}" aria-label="Marcar ${escapeHtml(bug.id)} como corregido">
            <i class="bi bi-check2-circle"></i>
          </button>
          <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${escapeHtml(bug.id)}" aria-label="Eliminar ${escapeHtml(bug.id)}">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `)
    .join('');
}

function renderMejoras() {
  const container = document.getElementById('mejoras-list');
  if (!state.mejoras.length) return renderEmpty(container, 'Aun no hay mejoras registradas.');

  container.innerHTML = state.mejoras
    .map((mejora) => `
      <article class="list-group-item improvement-item">
        <div class="d-flex justify-content-between gap-3 align-items-start">
          <strong>${escapeHtml(mejora.titulo)}</strong>
          ${prioridadBadge(mejora.prioridad)}
        </div>
        <p class="mb-1 mt-2"><strong>Justificacion:</strong> ${escapeHtml(mejora.justificacion)}</p>
        <p class="mb-0"><strong>Implementacion:</strong> ${escapeHtml(mejora.implementacion)}</p>
      </article>
    `)
    .join('');
}

function renderCoevaluaciones() {
  const container = document.getElementById('coevaluaciones-list');
  if (!state.coevaluaciones.length) return renderEmpty(container, 'Aun no hay coevaluaciones registradas.');

  container.innerHTML = state.coevaluaciones
    .map((item) => `
      <article class="list-group-item review-item">
        <div class="d-flex justify-content-between gap-3 align-items-start">
          <strong>${escapeHtml(item.revisor)}</strong>
          <span class="badge text-bg-secondary">${escapeHtml(item.listoExposicion)}</span>
        </div>
        <p class="mb-1 mt-2"><strong>Proyecto:</strong> ${escapeHtml(item.proyectoRevisado)}</p>
        <p class="mb-1"><strong>Fortaleza:</strong> ${escapeHtml(item.fortaleza)}</p>
        <p class="mb-0"><strong>Mejora recomendada:</strong> ${escapeHtml(item.mejora)}</p>
      </article>
    `)
    .join('');
}

function renderChecklist() {
  const container = document.getElementById('checklist-list');
  if (!state.checklist.length) return renderEmpty(container, 'Aun no hay requisitos de checklist.');

  container.innerHTML = state.checklist
    .map((item) => `
      <label class="list-group-item d-flex gap-3 align-items-start checklist-item ${item.cumple ? 'is-complete' : ''}">
        <input class="form-check-input mt-1" type="checkbox" data-check-id="${escapeHtml(item.id)}" ${item.cumple ? 'checked' : ''}>
        <span>
          <strong>${escapeHtml(item.requisito)}</strong><br>
          <small class="text-muted">Evidencia: ${escapeHtml(item.evidencia || 'Pendiente por completar en docs/05-checklist-qa-final.md')}</small>
        </span>
      </label>
    `)
    .join('');
}

export function bindEvents() {
  const Swal = globalThis.Swal;

  document.getElementById('bug-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = formToObject(event.currentTarget);
    const errores = validarBug(data);
    if (errores.length) return showErrors(errores);

    try {
      await createBug({
        id: nextId('BUG', state.bugs),
        titulo: data.titulo.trim(),
        area: data.area,
        prioridad: data.prioridad,
        estado: data.estado,
        evidencia: data.evidencia.trim(),
        correccion: data.correccion.trim(),
        archivo: data.archivo.trim(),
      });
      event.currentTarget.reset();
      await loadData();
      showSuccess('Bug registrado', 'Ahora documenta la evidencia y la correccion en docs/01-registro-bugs-final.md');
    } catch (error) {
      showApiError(error);
    }
  });

  document.getElementById('mejora-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = formToObject(event.currentTarget);
    const errores = validarMejora(data);
    if (errores.length) return showErrors(errores);

    try {
      await createMejora({ id: nextId('MEJ', state.mejoras), ...data });
      event.currentTarget.reset();
      await loadData();
      showSuccess('Mejora agregada', 'Recuerda justificarla en el plan de mejora final.');
    } catch (error) {
      showApiError(error);
    }
  });

  document.getElementById('coevaluacion-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = formToObject(event.currentTarget);
    const errores = validarCoevaluacion(data);
    if (errores.length) return showErrors(errores);

    try {
      await createCoevaluacion({ id: nextId('COE', state.coevaluaciones), ...data });
      event.currentTarget.reset();
      await loadData();
      showSuccess('Coevaluacion guardada', 'Incluye esta retroalimentacion en tu informe final.');
    } catch (error) {
      showApiError(error);
    }
  });

  document.getElementById('bugs-tbody').addEventListener('click', async (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;
    const bug = state.bugs.find((item) => item.id === id);
    if (!bug) return;

    try {
      if (action === 'fix') {
        await updateBug(id, { ...bug, estado: 'Corregido' });
        await loadData();
        showSuccess('Bug marcado como corregido');
      }

      if (action === 'delete' && Swal) {
        const confirmation = await Swal.fire({
          icon: 'warning',
          title: 'Confirmar eliminacion',
          html: `Se eliminara el registro <strong>${escapeHtml(bug.id)}</strong>: ${escapeHtml(bug.titulo)}.`,
          showCancelButton: true,
          confirmButtonText: 'Si, eliminar',
          cancelButtonText: 'Cancelar',
          confirmButtonColor: '#dc2626',
          reverseButtons: true,
        });

        if (!confirmation.isConfirmed) return;

        await deleteBug(id);
        await loadData();
        showSuccess('Bug eliminado');
      }

      if (action === 'delete' && !Swal) {
        await deleteBug(id);
        await loadData();
        showSuccess('Bug eliminado');
      }
    } catch (error) {
      showApiError(error);
    }
  });

  document.getElementById('checklist-list').addEventListener('change', async (event) => {
    const input = event.target.closest('input[data-check-id]');
    if (!input) return;
    const item = state.checklist.find((check) => check.id === input.dataset.checkId);
    if (!item) return;
    try {
      await updateChecklistItem(item.id, { ...item, cumple: input.checked });
      await loadData();
    } catch (error) {
      showApiError(error);
    }
  });
}
