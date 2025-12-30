import { Link } from 'react-router-dom'

function LandingNav() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-midnight rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-signal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-poppins font-bold text-midnight">RL Traffic Control</h1>
              <p className="text-xs text-gray-500">IEEE Research Project</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-sm font-medium text-signal">Home</a>
            <a href="#about" className="text-sm font-medium text-gray-700 hover:text-signal transition">About</a>
            <a href="#ieee" className="text-sm font-medium text-gray-700 hover:text-signal transition">IEEE Standards</a>
            <a href="#tools" className="text-sm font-medium text-gray-700 hover:text-signal transition">Tools & Tech</a>
            <a href="#implementation" className="text-sm font-medium text-gray-700 hover:text-signal transition">Implementation</a>
            <Link to="/dashboard" className="px-4 py-2 bg-midnight text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition">
              Admin Login
            </Link>
          </div>
          <button className="md:hidden p-2">
            <svg className="w-6 h-6 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default LandingNav

