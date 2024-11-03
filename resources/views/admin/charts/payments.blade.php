<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<div>
    <h5>Pagamentos</h5>
    <canvas id="paymentsChart"></canvas>
</div>

<script>
    const dailyPayments = @json($dailyPayments);

    const paymentsCtx = document.getElementById('paymentsChart').getContext('2d');
    new Chart(paymentsCtx, {
        type: 'line',
        data: {
            labels: dailyPayments.map(payment => payment.date),
            datasets: [{
                label: 'Total de Pagamentos',
                data: dailyPayments.map(payment => payment.total),
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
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