import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { ConsumptionReading } from '../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ConsumptionChartProps {
  data: ConsumptionReading[];
  period: number;
}

const ConsumptionChart = ({ data, period }: ConsumptionChartProps) => {
  const chartData = {
    labels: data.map(d => {
      const date = new Date(d.reading_date);
      return date.toLocaleDateString('pt-BR');
    }),
    datasets: [
      {
        label: `Consumo (kWh) - Últimos ${period} dias`,
        data: data.map(d => d.kwh),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Consumo (kWh)',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Data',
        },
      },
    },
  };

  return <Line options={options} data={chartData} />;
};

export default ConsumptionChart;
