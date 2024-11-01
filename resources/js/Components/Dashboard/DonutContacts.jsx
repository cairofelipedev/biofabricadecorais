// DonutChartContacts.js
import React from 'react';
import ReactApexChart from 'react-apexcharts';

const DonutChartContacts = ({ data }) => {
    const options = {
        chart: {
            type: 'donut',
        },
        labels: Object.keys(data), // Nomes dos tipos de contatos
    };

    const series = Object.values(data); // Valores de contagem para cada tipo

    return (
        <ReactApexChart
            options={options}
            series={series}
            type="donut"
            height="300"
            width={380}
        />
    );
};

export default DonutChartContacts;
