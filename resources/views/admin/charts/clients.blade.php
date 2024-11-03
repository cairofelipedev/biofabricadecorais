<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<div>
    <h5 class="text-center">Clientes</h5>
    <div class="contentchart">
        <canvas id="clientsChart" class="small-chart"></canvas>
    </div>
</div>

<script>
    const clientTypeCounts = @json($clientTypeCounts);

    const clientsCtx = document.getElementById('clientsChart').getContext('2d');
    new Chart(clientsCtx, {
        type: 'pie',
        data: {
            labels: Object.keys(clientTypeCounts),
            datasets: [{
                data: Object.values(clientTypeCounts),
                backgroundColor: ['#4CAF50', '#FF9800']
            }]
        }
    });
</script>