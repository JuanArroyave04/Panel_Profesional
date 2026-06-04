import { bindEvents, loadData } from './qa.js';

const app = document.getElementById('app');

app.innerHTML = `
  <header class="hero-shell" id="inicio">
    <nav class="navbar navbar-expand-lg navbar-dark container py-4">
      <a class="navbar-brand d-flex align-items-center gap-2 fw-bold" href="#inicio" aria-label="Ir al inicio">
        <span class="brand-icon"><i class="bi bi-shield-check"></i></span>
        <span>QA Final Semana 16</span>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain" aria-label="Abrir menu de navegacion">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarMain">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
          <li class="nav-item"><a class="nav-link" href="#dashboard">Dashboard</a></li>
          <li class="nav-item"><a class="nav-link" href="#bugs">Bugs</a></li>
          <li class="nav-item"><a class="nav-link" href="#coevaluacion">Coevaluacion</a></li>
          <li class="nav-item"><a class="nav-link" href="#mejora">Plan de mejora</a></li>
          <li class="nav-item"><a class="nav-link nav-cta" href="#entrega">Entrega final</a></li>
        </ul>
      </div>
    </nav>

    <section class="container hero-content pb-5">
      <div class="row align-items-center g-5">
        <div class="col-lg-7">
          <span class="brand-pill mb-3"><i class="bi bi-code-slash"></i> Proyecto web final + QA + mejora continua</span>
          <h1 class="display-4 fw-black mb-3">Panel profesional para diagnosticar, corregir y defender el proyecto final</h1>
          <p class="lead hero-lead mb-4">Esta aplicacion organiza la Semana 16 en un flujo real de aseguramiento de calidad: registro de bugs, retroalimentacion de pares, comparacion antes/despues, checklist de entrega y plan de mejora.</p>
          <div class="hero-actions d-flex flex-wrap gap-3">
            <a class="btn btn-light btn-lg" href="#bugs"><i class="bi bi-bug me-2"></i>Registrar bugs</a>
            <a class="btn btn-outline-light btn-lg" href="#dashboard"><i class="bi bi-graph-up-arrow me-2"></i>Ver metricas</a>
          </div>
        </div>
        <div class="col-lg-5">
          <article class="hero-card" aria-label="Resumen visual del proceso QA">
            <img class="hero-card-img" src="./src/assets/campus-trabajo-academico.jpg" alt="Campus universitario usado como contexto real para la entrega academica" />
            <div class="hero-card-body">
              <h2 class="h4 fw-bold mb-3">Ruta de entrega</h2>
              <div class="timeline-mini">
                <span>Diagnostico</span>
                <span>Correccion</span>
                <span>Evidencia</span>
                <span>Exposicion</span>
              </div>
              <p class="mb-0 text-muted">Cada accion debe quedar respaldada por datos, capturas y documentos completados.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </header>

  <main class="container main-grid pb-5">
    <section class="quality-banner p-4 mb-5">
      <div class="row align-items-center g-4">
        <div class="col-lg-8">
          <p class="eyebrow mb-2">Entrega academica profesional</p>
          <h2 class="h3 fw-bold mb-2">No basta con que la web abra: debe demostrar calidad.</h2>
          <p class="mb-0">El objetivo es evidenciar que el proyecto fue probado, corregido, documentado y preparado para defensa tecnica.</p>
        </div>
        <div class="col-lg-4">
          <div class="progress qa-progress" role="progressbar" aria-label="Progreso de bugs corregidos" aria-valuemin="0" aria-valuemax="100">
            <div id="qa-progress-bar" class="progress-bar" style="width: 0%">0% corregido</div>
          </div>
        </div>
      </div>
    </section>

    <section id="dashboard" class="section-block mb-5">
      <div class="section-heading mb-4">
        <span class="section-number">01</span>
        <div>
          <h2 class="section-title mb-1">Dashboard de aseguramiento de calidad</h2>
          <p class="text-muted mb-0">Metricas para explicar el estado real del proyecto durante la exposicion.</p>
        </div>
      </div>
      <div class="metric-grid mb-4">
        <article class="metric-card"><span>Bugs</span><strong id="metric-total-bugs">0</strong><i class="bi bi-bug"></i></article>
        <article class="metric-card"><span>Corregidos</span><strong id="metric-corregidos">0</strong><i class="bi bi-check2-circle"></i></article>
        <article class="metric-card"><span>Pendientes</span><strong id="metric-pendientes">0</strong><i class="bi bi-hourglass-split"></i></article>
        <article class="metric-card"><span>Criticos alta</span><strong id="metric-alta">0</strong><i class="bi bi-exclamation-triangle"></i></article>
        <article class="metric-card"><span>Mejoras</span><strong id="metric-mejoras">0</strong><i class="bi bi-lightbulb"></i></article>
        <article class="metric-card"><span>Coevaluaciones</span><strong id="metric-coevaluaciones">0</strong><i class="bi bi-people"></i></article>
        <article class="metric-card metric-card-highlight"><span>Progreso QA</span><strong id="metric-progreso">0%</strong><i class="bi bi-speedometer2"></i></article>
      </div>
      <div class="card card-soft chart-card"><div class="card-body"><canvas id="bugsChart" height="180"></canvas></div></div>
    </section>

    <section id="bugs" class="section-block mb-5">
      <div class="section-heading mb-4">
        <span class="section-number">02</span>
        <div>
          <h2 class="section-title mb-1">Registro de bugs priorizado</h2>
          <p class="text-muted mb-0">Documenta errores, evidencia, correccion aplicada y estado final.</p>
        </div>
        <span class="badge text-bg-primary ms-lg-auto">Entregable principal</span>
      </div>
      <div class="row g-4">
        <div class="col-lg-5">
          <div class="card card-soft form-card">
            <div class="card-body p-4">
              <h3 class="h5 fw-bold mb-3"><i class="bi bi-plus-circle me-2"></i>Registrar bug o mejora aplicada</h3>
              <form id="bug-form" class="vstack gap-3" novalidate>
                <div>
                  <label class="form-label" for="titulo">Error encontrado</label>
                  <input class="form-control" id="titulo" name="titulo" placeholder="Ej: El formulario permite enviar campos vacios" autocomplete="off">
                </div>
                <div class="row g-2">
                  <div class="col-md-6">
                    <label class="form-label" for="area">Area</label>
                    <select class="form-select" id="area" name="area">
                      <option value="">Selecciona...</option>
                      <option>Funcionalidad</option>
                      <option>Validacion</option>
                      <option>JSON Server</option>
                      <option>Usabilidad</option>
                      <option>Accesibilidad</option>
                      <option>Documentacion</option>
                      <option>Exposicion</option>
                      <option>Rendimiento</option>
                      <option>Responsive</option>
                    </select>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label" for="prioridad">Prioridad</label>
                    <select class="form-select" id="prioridad" name="prioridad">
                      <option value="">Selecciona...</option>
                      <option>Alta</option>
                      <option>Media</option>
                      <option>Baja</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label class="form-label" for="estado">Estado</label>
                  <select class="form-select" id="estado" name="estado">
                    <option>Pendiente</option>
                    <option>En revision</option>
                    <option>Corregido</option>
                  </select>
                </div>
                <div>
                  <label class="form-label" for="archivo">Archivo o seccion modificada</label>
                  <input class="form-control" id="archivo" name="archivo" placeholder="Ej: src/js/validaciones.js" autocomplete="off">
                </div>
                <div>
                  <label class="form-label" for="evidencia">Ruta de evidencia</label>
                  <input class="form-control" id="evidencia" name="evidencia" placeholder="Ej: evidencias/antes/bug-004.png" autocomplete="off">
                  <small class="form-text text-muted">Debe iniciar por evidencias/ y terminar en .png, .jpg, .jpeg o .webp.</small>
                </div>
                <div>
                  <label class="form-label" for="correccion">Correccion aplicada o propuesta</label>
                  <textarea class="form-control" id="correccion" name="correccion" rows="4" placeholder="Explica que cambiaste y por que mejora el proyecto."></textarea>
                </div>
                <button class="btn btn-success btn-lg" type="submit"><i class="bi bi-plus-circle me-2"></i>Registrar bug</button>
              </form>
            </div>
          </div>
        </div>
        <div class="col-lg-7">
          <div class="card card-soft table-card">
            <div class="card-body p-4">
              <h3 class="h5 fw-bold mb-3"><i class="bi bi-database-check me-2"></i>Bugs registrados en JSON Server</h3>
              <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                  <thead><tr><th>ID</th><th>Error</th><th>Area</th><th>Prioridad</th><th>Estado</th><th>Archivo</th><th>Acciones</th></tr></thead>
                  <tbody id="bugs-tbody"></tbody>
                </table>
              </div>
              <p class="small text-muted mt-3 mb-0">Despues de registrar o corregir bugs, completa tambien docs/01-registro-bugs-final.md y docs/03-comparacion-antes-despues.md.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="coevaluacion" class="section-block mb-5">
      <div class="section-heading mb-4">
        <span class="section-number">03</span>
        <div>
          <h2 class="section-title mb-1">Coevaluacion y retroalimentacion entre pares</h2>
          <p class="text-muted mb-0">Registra una revision tecnica clara, respetuosa y accionable.</p>
        </div>
      </div>
      <div class="row g-4">
        <div class="col-lg-5">
          <div class="card card-soft form-card"><div class="card-body p-4">
            <h3 class="h5 fw-bold mb-3">Nueva coevaluacion</h3>
            <form id="coevaluacion-form" class="vstack gap-3" novalidate>
              <div><label class="form-label" for="revisor">Revisor o equipo</label><input class="form-control" id="revisor" name="revisor" placeholder="Ej: Juan Esteban y Jeronimo"></div>
              <div><label class="form-label" for="proyectoRevisado">Proyecto revisado</label><input class="form-control" id="proyectoRevisado" name="proyectoRevisado" placeholder="Ej: QA Final Semana 16"></div>
              <div><label class="form-label" for="fortaleza">Fortaleza encontrada</label><textarea class="form-control" id="fortaleza" name="fortaleza" rows="3"></textarea></div>
              <div><label class="form-label" for="mejoraRecomendada">Mejora recomendada</label><textarea class="form-control" id="mejoraRecomendada" name="mejora" rows="3"></textarea></div>
              <div>
                <label class="form-label" for="listoExposicion">Estado para exposicion</label>
                <select class="form-select" id="listoExposicion" name="listoExposicion">
                  <option>Listo</option>
                  <option>En revision</option>
                  <option>Requiere ajustes</option>
                </select>
              </div>
              <button class="btn btn-primary btn-lg" type="submit"><i class="bi bi-people me-2"></i>Guardar coevaluacion</button>
            </form>
          </div></div>
        </div>
        <div class="col-lg-7">
          <div class="card card-soft"><div class="card-body p-4">
            <h3 class="h5 fw-bold mb-3">Retroalimentacion registrada</h3>
            <div id="coevaluaciones-list" class="list-group list-group-flush"></div>
          </div></div>
        </div>
      </div>
    </section>

    <section id="mejora" class="section-block mb-5">
      <div class="section-heading mb-4">
        <span class="section-number">04</span>
        <div>
          <h2 class="section-title mb-1">Plan de mejora final</h2>
          <p class="text-muted mb-0">Propuestas viables, priorizadas y justificadas para evolucionar el proyecto.</p>
        </div>
      </div>
      <div class="row g-4">
        <div class="col-lg-5">
          <div class="card card-soft form-card"><div class="card-body p-4">
            <h3 class="h5 fw-bold mb-3">Agregar mejora</h3>
            <form id="mejora-form" class="vstack gap-3" novalidate>
              <div><label class="form-label" for="tituloMejora">Titulo de la mejora</label><input class="form-control" id="tituloMejora" name="titulo" placeholder="Ej: Exportar reporte de QA a CSV"></div>
              <div>
                <label class="form-label" for="prioridadMejora">Prioridad</label>
                <select class="form-select" id="prioridadMejora" name="prioridad">
                  <option value="">Selecciona...</option>
                  <option>Alta</option>
                  <option>Media</option>
                  <option>Baja</option>
                </select>
              </div>
              <div><label class="form-label" for="justificacion">Justificacion</label><textarea class="form-control" id="justificacion" name="justificacion" rows="3"></textarea></div>
              <div><label class="form-label" for="implementacion">Como se implementaria</label><textarea class="form-control" id="implementacion" name="implementacion" rows="3"></textarea></div>
              <button class="btn btn-warning btn-lg" type="submit"><i class="bi bi-lightbulb me-2"></i>Guardar mejora</button>
            </form>
          </div></div>
        </div>
        <div class="col-lg-7">
          <div class="card card-soft"><div class="card-body p-4">
            <h3 class="h5 fw-bold mb-3">Mejoras propuestas</h3>
            <div id="mejoras-list" class="list-group list-group-flush"></div>
          </div></div>
        </div>
      </div>
    </section>

    <section id="entrega" class="section-block mb-5">
      <div class="section-heading mb-4">
        <span class="section-number">05</span>
        <div>
          <h2 class="section-title mb-1">Checklist final de entrega</h2>
          <p class="text-muted mb-0">Control final para Moodle, evidencias y defensa del proyecto.</p>
        </div>
      </div>
      <div class="card card-soft"><div class="card-body p-4">
        <div id="checklist-list" class="list-group list-group-flush"></div>
      </div></div>
    </section>
  </main>

  <footer class="footer py-4">
    <div class="container d-flex flex-column flex-md-row justify-content-between gap-2 align-items-md-center">
      <span><strong>Semana 16 QA Final</strong> - Proyecto validado con JSON Server, Bootstrap, SweetAlert2 y Chart.js.</span>
      <span>Entrega preparada para exposicion tecnica.</span>
    </div>
  </footer>
`;

bindEvents();
loadData();
