// LineChart.js
import React from 'react';
import ReactApexChart from 'react-apexcharts';

const LineChart = ({ data }) => {
    // Extrair as datas e valores para o gráfico
    const dates = data.map(item => item.date);
    const totals = data.map(item => item.total);

    const options = {
        chart: {
            type: 'line',
            height: 350
        },
        stroke: {
            curve: 'smooth'
        },
        xaxis: {
            categories: dates,
            title: {
                text: 'Data'
            }
        },
        yaxis: {
            title: {
                text: 'Total de Pagamentos'
            },
            min: 0,
            labels: {
                formatter: (val) => `R$ ${(val).toFixed(2)}`, // Dividir por 100 e formatar para 2 casas decimais
            },
        },
        tooltip: {
            y: {
                formatter: val => `R$ ${val.toFixed(2)}`
            }
        },
        colors: ['#1E90FF'] // Azul
    };

    const series = [
        {
            name: 'Total de Pagamentos',
            data: data.map(item => parseFloat(item.total)), // Garantir que total é float
        },
    ];

    return (
        <ReactApexChart
            options={options}
            series={series}
            type="line"
            height="300"
            width="100%"
        />
    );
};

export default LineChart;
