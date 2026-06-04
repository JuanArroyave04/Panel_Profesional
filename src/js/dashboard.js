let chart = null;

function setMetric(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

export function renderDashboard(bugs = [], mejoras = [], coevaluaciones = []) {
  const Chart = globalThis.Chart;
  const total = bugs.length;
  const corregidos = bugs.filter((bug) => bug.estado === 'Corregido').length;
  const pendientes = bugs.filter((bug) => bug.estado !== 'Corregido').length;
  const bugsAlta = bugs.filter((bug) => bug.prioridad === 'Alta').length;
  const progreso = total === 0 ? 100 : Math.round((corregidos / total) * 100);

  setMetric('metric-total-bugs', total);
  setMetric('metric-corregidos', corregidos);
  setMetric('metric-pendientes', pendientes);
  setMetric('metric-mejoras', mejoras.length);
  setMetric('metric-coevaluaciones', coevaluaciones.length);
  setMetric('metric-progreso', `${progreso}%`);
  setMetric('metric-alta', bugsAlta);

  const progressBar = document.getElementById('qa-progress-bar');
  if (progressBar) {
    progressBar.style.width = `${progreso}%`;
    progressBar.setAttribute('aria-valuenow', String(progreso));
    progressBar.textContent = `${progreso}% corregido`;
  }

  const ctx = document.getElementById('bugsChart');
  if (!ctx || !Chart) return;

  const prioridades = ['Alta', 'Media', 'Baja'];
  const data = prioridades.map((prioridad) => bugs.filter((bug) => bug.prioridad === prioridad).length);

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: prioridades,
      datasets: [
        {
          label: 'Bugs por prioridad',
          data,
          borderWidth: 2,
          borderRadius: 14,
          backgroundColor: ['#dc2626', '#f59e0b', '#16a34a'],
          borderColor: ['#991b1b', '#b45309', '#166534'],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: 'Priorizacion de bugs encontrados',
          color: '#12352b',
          font: { size: 16, weight: 'bold' },
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: { beginAtZero: true, ticks: { precision: 0 } },
      },
    },
  });
}
