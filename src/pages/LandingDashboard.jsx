import { useEffect, useRef } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

function LandingDashboard() {
  const trafficFlowData = {
    labels: ['00:00', '00:10', '00:20', '00:30', '00:40', '00:50', '01:00'],
    datasets: [
      {
        label: 'North-South',
        data: [45, 52, 48, 55, 58, 54, 60],
        borderColor: '#00C896',
        backgroundColor: 'rgba(0, 200, 150, 0.1)',
        tension: 0.4
      },
      {
        label: 'East-West',
        data: [38, 42, 40, 45, 48, 46, 50],
        borderColor: '#FFB703',
        backgroundColor: 'rgba(255, 183, 3, 0.1)',
        tension: 0.4
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Vehicles/min'
        }
      }
    }
  }

  return (
    <section className="mb-8 sm:mb-12">
      <h3 className="text-lg sm:text-xl font-inter font-semibold text-midnight mb-4 sm:mb-6">Landing Dashboard</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-signal bg-opacity-10 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-signal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
              </svg>
            </div>
            <span className="text-xs font-medium text-signal bg-signal bg-opacity-10 px-2 py-1 rounded">+12.3%</span>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 mb-1">Traffic Flow Efficiency</p>
          <p className="text-2xl sm:text-3xl font-inter font-bold text-midnight">87.4%</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-amber bg-opacity-10 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-amber" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <span className="text-xs font-medium text-signal bg-signal bg-opacity-10 px-2 py-1 rounded">-8.7s</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Avg. Wait Time</p>
          <p className="text-3xl font-inter font-bold text-midnight">42.3s</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-midnight bg-opacity-10 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
              </svg>
            </div>
            <span className="text-xs font-medium text-signal bg-signal bg-opacity-10 px-2 py-1 rounded">Active</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">RL Agent Status</p>
          <p className="text-3xl font-inter font-bold text-midnight">Online</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-traffic bg-opacity-10 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-traffic" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
              </svg>
            </div>
            <span className="text-xs font-medium text-signal bg-signal bg-opacity-10 px-2 py-1 rounded">-15%</span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Congestion Events</p>
          <p className="text-3xl font-inter font-bold text-midnight">23</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
            <h4 className="text-base sm:text-lg font-inter font-semibold text-midnight">Real-Time Traffic Flow</h4>
            <select className="w-full sm:w-auto px-3 py-1 border border-gray-300 rounded-lg text-xs sm:text-sm">
              <option>Last Hour</option>
              <option>Last 6 Hours</option>
              <option>Last 24 Hours</option>
            </select>
          </div>
          <div className="h-48 sm:h-64 overflow-hidden">
            <Line data={trafficFlowData} options={chartOptions} />
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h4 className="text-lg font-inter font-semibold text-midnight mb-6">System Status</h4>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Model Accuracy</span>
                <span className="text-sm font-medium text-signal">94.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-signal h-2 rounded-full" style={{ width: '94.2%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Learning Progress</span>
                <span className="text-sm font-medium text-midnight">78.5%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-midnight h-2 rounded-full" style={{ width: '78.5%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">System Load</span>
                <span className="text-sm font-medium text-amber">62.8%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-amber h-2 rounded-full" style={{ width: '62.8%' }}></div>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 mb-3">Active Intersections</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-signal bg-opacity-10 rounded-lg p-2 text-center">
                  <p className="text-lg font-bold text-signal">12</p>
                  <p className="text-xs text-gray-600">Optimal</p>
                </div>
                <div className="bg-amber bg-opacity-10 rounded-lg p-2 text-center">
                  <p className="text-lg font-bold text-amber">3</p>
                  <p className="text-xs text-gray-600">Moderate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingDashboard

