import ReactEcharts from 'echarts-for-react';

const CoffeeProductionChart = ({ datos, tipoCafe }) => {
  const meses = datos.map((item) => item.mes);
  const valorCafe = datos.map((item) => item.total_valor);
  const cantidadCafe = datos.map((item) => item.total_cantidad);

  const nombreValor = `Valor ${tipoCafe.toLowerCase()}`;

  const option = {
    title: {
      text: `Producción Mensual de ${tipoCafe}`,
      left: 'center',
      textStyle: {
        color: '#3F3F3F',
        fontSize: 16,
      },
    },

    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
    },

    legend: {
      data: ['Cantidad en kilos', nombreValor],
      bottom: '5%',
      textStyle: { color: '#3F3F3F' },
    },

    grid: {
      left: '9%',
      right: '7%',
      bottom: '30%',
    },

    xAxis: {
      name: 'Meses',
      type: 'category',
      data: meses,
      axisLabel: {
        rotate: meses.length > 4 ? 45 : 0,
        interval: 0,
        fontSize: 10,
      },
    },

    yAxis: [
      {
        type: 'value',
        name: 'Producción (kg)',
      },
      {
        type: 'value',
        name: 'Valor (CO)',
        position: 'right',
      },
    ],

    series: [
      {
        name: 'Cantidad en kilos',
        type: 'bar',
        data: cantidadCafe,
        yAxisIndex: 0,
        itemStyle: { color: '#1A4D2E' },
      },
      {
        name: nombreValor,
        type: 'bar',
        data: valorCafe,
        yAxisIndex: 1,
        itemStyle: { color: '#2E7D32' },
      },
    ],
  };

  return <ReactEcharts option={option} />;
};

export default CoffeeProductionChart;