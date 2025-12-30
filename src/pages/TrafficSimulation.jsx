function TrafficSimulation() {
  return (
    <section className="mb-8 sm:mb-12">
      <h3 className="text-lg sm:text-xl font-inter font-semibold text-midnight mb-4 sm:mb-6">Traffic Simulation View</h3>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="lg:col-span-3 bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
            <h4 className="text-base sm:text-lg font-inter font-semibold text-midnight">Live Intersection Simulation</h4>
            <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none px-3 py-1 bg-signal text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-opacity-90">
                Play
              </button>
              <button className="flex-1 sm:flex-none px-3 py-1 bg-gray-200 text-gray-700 rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-300">
                Pause
              </button>
              <button className="flex-1 sm:flex-none px-3 py-1 bg-gray-200 text-gray-700 rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-300">
                Reset
              </button>
            </div>
          </div>
          <div className="bg-graphite rounded-lg p-4 sm:p-8 mb-4" style={{ height: '300px', minHeight: '300px' }}>
            <div className="grid grid-cols-3 grid-rows-3 gap-4 h-full">
              <div className="col-start-2 bg-gray-300 rounded flex items-center justify-center">
                <div className="text-center">
                  <div className="w-8 h-8 bg-signal rounded-full mx-auto mb-2"></div>
                  <p className="text-xs font-medium">North: GO</p>
                  <p className="text-xs text-gray-600">12 vehicles</p>
                </div>
              </div>
              <div></div>
              <div></div>
              <div className="bg-gray-300 rounded flex items-center justify-center">
                <div className="text-center">
                  <div className="w-8 h-8 bg-traffic rounded-full mx-auto mb-2"></div>
                  <p className="text-xs font-medium">West: STOP</p>
                  <p className="text-xs text-gray-600">8 vehicles</p>
                </div>
              </div>
              <div className="bg-midnight bg-opacity-5 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-12 h-12 text-midnight mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                  </svg>
                  <p className="text-sm font-medium text-midnight">Intersection A</p>
                </div>
              </div>
              <div className="bg-gray-300 rounded flex items-center justify-center">
                <div className="text-center">
                  <div className="w-8 h-8 bg-traffic rounded-full mx-auto mb-2"></div>
                  <p className="text-xs font-medium">East: STOP</p>
                  <p className="text-xs text-gray-600">5 vehicles</p>
                </div>
              </div>
              <div></div>
              <div className="col-start-2 bg-gray-300 rounded flex items-center justify-center">
                <div className="text-center">
                  <div className="w-8 h-8 bg-amber rounded-full mx-auto mb-2"></div>
                  <p className="text-xs font-medium">South: WAIT</p>
                  <p className="text-xs text-gray-600">15 vehicles</p>
                </div>
              </div>
              <div></div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-signal bg-opacity-10 rounded-lg p-3 text-center">
              <p className="text-xl sm:text-2xl font-bold text-signal">40</p>
              <p className="text-xs text-gray-600">Total Vehicles</p>
            </div>
            <div className="bg-amber bg-opacity-10 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-amber">38s</p>
              <p className="text-xs text-gray-600">Avg Wait</p>
            </div>
            <div className="bg-midnight bg-opacity-10 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-midnight">2.4</p>
              <p className="text-xs text-gray-600">Throughput</p>
            </div>
            <div className="bg-traffic bg-opacity-10 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-traffic">1</p>
              <p className="text-xs text-gray-600">Congestion</p>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h4 className="text-sm font-inter font-semibold text-midnight mb-4">Signal Timing</h4>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-600">North-South</span>
                  <span className="text-xs font-medium text-signal">45s</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-signal h-1.5 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-600">East-West</span>
                  <span className="text-xs font-medium text-traffic">15s</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-traffic h-1.5 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h4 className="text-sm font-inter font-semibold text-midnight mb-4">RL Decision Log</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-signal rounded-full mt-1"></div>
                <div>
                  <p className="text-gray-800 font-medium">Action: Extend Green</p>
                  <p className="text-gray-500">Reward: +0.82</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-amber rounded-full mt-1"></div>
                <div>
                  <p className="text-gray-800 font-medium">Action: Switch Phase</p>
                  <p className="text-gray-500">Reward: +0.45</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-signal rounded-full mt-1"></div>
                <div>
                  <p className="text-gray-800 font-medium">Action: Maintain</p>
                  <p className="text-gray-500">Reward: +0.91</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrafficSimulation

