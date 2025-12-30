import { Line, Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

function PerformanceAnalytics() {
  const rewardData = {
    labels: Array.from({ length: 20 }, (_, i) => (i + 1) * 100),
    datasets: [
      {
        label: 'Cumulative Reward',
        data: [0.2, 0.35, 0.48, 0.52, 0.58, 0.62, 0.65, 0.68, 0.71, 0.73, 0.75, 0.76, 0.77, 0.78, 0.79, 0.79, 0.80, 0.80, 0.81, 0.82],
        borderColor: '#0A1A2F',
        backgroundColor: 'rgba(10, 26, 47, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  }

  const waitTimeData = {
    labels: ['Fixed Timing', 'Actuated', 'RL Agent'],
    datasets: [
      {
        label: 'Average Wait Time (seconds)',
        data: [65.4, 58.2, 42.3],
        backgroundColor: ['#E63946', '#FFB703', '#00C896']
      }
    ]
  }

  const actionData = {
    labels: ['Extend Green', 'Switch Phase', 'Maintain', 'Early Switch'],
    datasets: [
      {
        data: [35, 28, 25, 12],
        backgroundColor: ['#00C896', '#FFB703', '#0A1A2F', '#E63946']
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Reward'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Episodes'
        }
      }
    }
  }

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Wait Time (s)'
        }
      }
    }
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  }

  return (
    <section className="mb-8 sm:mb-12">
      <h3 className="text-lg sm:text-xl font-inter font-semibold text-midnight mb-4 sm:mb-6">Performance Analytics & Results</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <h4 className="text-base sm:text-lg font-inter font-semibold text-midnight mb-4 sm:mb-6">Cumulative Reward Over Episodes</h4>
          <div className="h-48 sm:h-64 overflow-hidden">
            <Line data={rewardData} options={chartOptions} />
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <h4 className="text-base sm:text-lg font-inter font-semibold text-midnight mb-4 sm:mb-6">Average Wait Time Comparison</h4>
          <div className="h-48 sm:h-64 overflow-hidden">
            <Bar data={waitTimeData} options={barOptions} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <h4 className="text-base sm:text-lg font-inter font-semibold text-midnight mb-4 sm:mb-6">Action Distribution</h4>
          <div className="h-48 sm:h-64 overflow-hidden">
            <Doughnut data={actionData} options={doughnutOptions} />
          </div>
        </div>
        <div className="lg:col-span-2 bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <h4 className="text-base sm:text-lg font-inter font-semibold text-midnight mb-4 sm:mb-6">Performance Metrics</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Metric</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Baseline</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">RL Agent</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Improvement</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-800">Avg Wait Time</td>
                  <td className="py-3 px-4 text-gray-600">58.2s</td>
                  <td className="py-3 px-4 text-signal font-medium">42.3s</td>
                  <td className="py-3 px-4 text-signal font-medium">-27.3%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-800">Throughput</td>
                  <td className="py-3 px-4 text-gray-600">1.8 veh/s</td>
                  <td className="py-3 px-4 text-signal font-medium">2.4 veh/s</td>
                  <td className="py-3 px-4 text-signal font-medium">+33.3%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-800">Queue Length</td>
                  <td className="py-3 px-4 text-gray-600">12.4 veh</td>
                  <td className="py-3 px-4 text-signal font-medium">8.1 veh</td>
                  <td className="py-3 px-4 text-signal font-medium">-34.7%</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-gray-800">Congestion Events</td>
                  <td className="py-3 px-4 text-gray-600">38</td>
                  <td className="py-3 px-4 text-signal font-medium">23</td>
                  <td className="py-3 px-4 text-signal font-medium">-39.5%</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-gray-800">System Efficiency</td>
                  <td className="py-3 px-4 text-gray-600">72.1%</td>
                  <td className="py-3 px-4 text-signal font-medium">87.4%</td>
                  <td className="py-3 px-4 text-signal font-medium">+21.2%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PerformanceAnalytics

