<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<div>
    <h5>Prospecção Leads</h5>
    <canvas id="contactsChart"></canvas>
</div>

<script>
    const contactCounts = @json($contactCounts);

    const contactsCtx = document.getElementById('contactsChart').getContext('2d');
    new Chart(contactsCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(contactCounts),
            datasets: [{
                label: 'Contatos',
                data: Object.values(contactCounts),
                backgroundColor: '#3F51B5'
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
</script>