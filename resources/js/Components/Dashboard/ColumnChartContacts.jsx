// ColumnChartContacts.js
import React from 'react';
import ReactApexChart from 'react-apexcharts';

const ColumnChartContacts = ({ data }) => {
    const options = {
        series: [
            {
                name: 'Quantidade',
                data: [
                    data['Pessoa Física'] || 0,
                    data['Pessoa Jurídica'] || 0,
                    data['Biojornalista'] || 0,
                    data['Biovoluntário'] || 0,
                    data['Biosimpatizante'] || 0
                ],
                color: '#1E90FF' // Azul
            }
        ],
        chart: {
            type: 'bar',
            height: 350
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            show: true,
            width: 2,
            colors: ['transparent']
        },
        xaxis: {
            categories: [
                'Pessoa Física',
                'Pessoa Jurídica',
                'Biojornalista',
                'Biovoluntário',
                'Biosimpatizante'
            ]
        },
        yaxis: {
            title: {
                text: 'Número de Contatos'
            },
            min: 0
        },
        fill: {
            opacity: 1,
            colors: ['#1E90FF'] // Azul
        },
        tooltip: {
            y: {
                formatter: (val) => `${val} Contatos`
            }
        }
    };

    return (
        <ReactApexChart
            options={options}
            series={options.series}
            type="bar"
            height="300"
            width="100%"
        />
    );
};

export default ColumnChartContacts;
