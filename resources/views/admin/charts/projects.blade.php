<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<div>
    <h5>Prospecção de Projetos por Segmento</h5>
    <canvas id="projectsChart" class="small-chart"></canvas>
</div>

<script>
    const projectCounts = @json($projectCounts); // Recebe os dados do Controller

    const projectsCtx = document.getElementById('projectsChart').getContext('2d');
    new Chart(projectsCtx, {
        type: 'pie', // Tipo 'pie' para o gráfico de pizza
        data: {
            labels: Object.keys(projectCounts),
            datasets: [{
                data: Object.values(projectCounts),
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0']
            }]
        }
    });
</script>