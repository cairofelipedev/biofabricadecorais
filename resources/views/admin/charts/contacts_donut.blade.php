<style>

</style>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<div class="pt-4">
    <h5 class="text-center">Prospecção - Geral</h5>
    <div class="contentchart">
        <canvas id="contactsChart2" class="small-chart"></canvas>
    </div>
</div>

<script>
    const contactCounts2 = @json($contactCounts2); // Recebe os dados do Controller

    const contactsCtx2 = document.getElementById('contactsChart2').getContext('2d');
    new Chart(contactsCtx2, {
        type: 'doughnut', // Tipo 'doughnut' para o gráfico de donut
        data: {
            labels: Object.keys(contactCounts2),
            datasets: [{
                data: Object.values(contactCounts2),
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
            }]
        }
    });
</script>