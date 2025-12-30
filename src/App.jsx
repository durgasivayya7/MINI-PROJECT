import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LandingDashboard from './pages/LandingDashboard'
import TrafficSimulation from './pages/TrafficSimulation'
import RLControlPanel from './pages/RLControlPanel'
import PerformanceAnalytics from './pages/PerformanceAnalytics'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<LandingDashboard />} />
          <Route path="simulation" element={<TrafficSimulation />} />
          <Route path="control" element={<RLControlPanel />} />
          <Route path="analytics" element={<PerformanceAnalytics />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App

