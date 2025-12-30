import { useState } from 'react'

function RLControlPanel() {
  const [learningRate, setLearningRate] = useState(0.001)
  const [discountFactor, setDiscountFactor] = useState(0.95)
  const [explorationRate, setExplorationRate] = useState(0.1)
  const [batchSize, setBatchSize] = useState(64)

  return (
    <section className="mb-8 sm:mb-12">
      <h3 className="text-lg sm:text-xl font-inter font-semibold text-midnight mb-4 sm:mb-6">Reinforcement Learning Control Panel</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
          <h4 className="text-base sm:text-lg font-inter font-semibold text-midnight mb-4 sm:mb-6">Hyperparameter Configuration</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Learning Rate (α)</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={learningRate}
                onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.0</span>
                <span className="font-medium text-midnight">{learningRate.toFixed(3)}</span>
                <span>1.0</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Discount Factor (γ)</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={discountFactor}
                onChange={(e) => setDiscountFactor(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.0</span>
                <span className="font-medium text-midnight">{discountFactor.toFixed(2)}</span>
                <span>1.0</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exploration Rate (ε)</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={explorationRate}
                onChange={(e) => setExplorationRate(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.0</span>
                <span className="font-medium text-midnight">{explorationRate.toFixed(2)}</span>
                <span>1.0</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Batch Size</label>
              <input
                type="number"
                value={batchSize}
                onChange={(e) => setBatchSize(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Algorithm</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                <option>Deep Q-Network (DQN)</option>
                <option>Double DQN</option>
                <option>Dueling DQN</option>
                <option>A3C</option>
                <option>PPO</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reward Function</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                <option>Wait Time Minimization</option>
                <option>Throughput Maximization</option>
                <option>Hybrid Approach</option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
            <button
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300"
              onClick={() => {
                setLearningRate(0.001)
                setDiscountFactor(0.95)
                setExplorationRate(0.1)
                setBatchSize(64)
              }}
            >
              Reset to Default
            </button>
            <button className="px-4 py-2 bg-signal text-white rounded-lg font-medium hover:bg-opacity-90">
              Apply Changes
            </button>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h4 className="text-sm font-inter font-semibold text-midnight mb-4">Training Status</h4>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-600">Episode</span>
                  <span className="text-xs font-medium text-midnight">1,247 / 2,000</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-midnight h-2 rounded-full" style={{ width: '62.35%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-600">Avg Reward</span>
                  <span className="text-xs font-medium text-signal">+0.78</span>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-600">Loss</span>
                  <span className="text-xs font-medium text-amber">0.042</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h4 className="text-sm font-inter font-semibold text-midnight mb-4">Model Actions</h4>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-signal text-white rounded-lg text-sm font-medium hover:bg-opacity-90">
                Start Training
              </button>
              <button className="w-full px-4 py-2 bg-amber text-white rounded-lg text-sm font-medium hover:bg-opacity-90">
                Pause Training
              </button>
              <button className="w-full px-4 py-2 bg-midnight text-white rounded-lg text-sm font-medium hover:bg-opacity-90">
                Save Checkpoint
              </button>
              <button className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300">
                Load Model
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RLControlPanel

