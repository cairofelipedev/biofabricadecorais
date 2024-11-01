// DonutChart.js
import React from 'react';
import ReactApexChart from 'react-apexcharts';

const DonutChart = ({ data }) => {
  const options = {
    chart: {
      type: 'donut',
    },
    labels: Object.keys(data), // Obtém as chaves como rótulos ('Bioturista' e 'Biotutor')
  };

  const series = Object.values(data); // Extrai os valores [1, 3] do objeto para `series`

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

export default DonutChart;
