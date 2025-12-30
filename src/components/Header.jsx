import { useNavigate } from 'react-router-dom'

function Header({ onMenuClick }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <header className="bg-white shadow-sm px-4 sm:px-6 lg:px-8 py-4 border-b border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 text-midnight hover:bg-gray-100 rounded-lg transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
          <div>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-inter font-bold text-midnight">
              Intelligent Traffic Management System
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 hidden sm:block">
              Reinforcement Learning Based Adaptive Control
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-signal rounded-full animate-pulse"></div>
            <span className="text-xs sm:text-sm text-gray-600 hidden sm:inline">System Active</span>
          </div>
          <button 
            onClick={handleLogout}
            className="px-3 sm:px-4 py-2 bg-traffic text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-opacity-90 transition"
            title="Logout"
          >
            <span className="hidden sm:inline">Logout</span>
            <svg className="sm:hidden w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
            </svg>
          </button>
          <button className="px-3 sm:px-4 py-2 bg-midnight text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-opacity-90 transition">
            <span className="hidden sm:inline">Export Data</span>
            <span className="sm:hidden">Export</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

