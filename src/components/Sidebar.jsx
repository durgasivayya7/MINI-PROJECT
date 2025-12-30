import { NavLink, useNavigate } from 'react-router-dom'

function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    // Close sidebar on mobile if open
    if (onClose) {
      onClose()
    }
    // Navigate to home page
    navigate('/')
  }

  const handleNavClick = () => {
    // Close sidebar on mobile when navigation link is clicked
    if (onClose) {
      onClose()
    }
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        ></div>
      )}
      
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-midnight text-white flex flex-col transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
      <div className="p-6 border-b border-gray-700 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-inter font-bold text-signal">RL Traffic Control</h1>
          <p className="text-xs text-gray-400 mt-1">IEEE Standard System</p>
        </div>
        <button 
          onClick={onClose}
          className="lg:hidden text-gray-400 hover:text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      <nav className="flex-1 p-4">
        <NavLink
          to="/dashboard"
          end
          onClick={handleNavClick}
          className={({ isActive }) =>
            `block px-4 py-3 mb-2 rounded-lg font-medium transition ${
              isActive
                ? 'bg-signal bg-opacity-20 text-signal'
                : 'text-gray-300 hover:bg-gray-800'
            }`
          }
        >
          <svg className="inline-block w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
          </svg>
          Landing Dashboard
        </NavLink>
        <NavLink
          to="/dashboard/simulation"
          onClick={handleNavClick}
          className={({ isActive }) =>
            `block px-4 py-3 mb-2 rounded-lg font-medium transition ${
              isActive
                ? 'bg-signal bg-opacity-20 text-signal'
                : 'text-gray-300 hover:bg-gray-800'
            }`
          }
        >
          <svg className="inline-block w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
          </svg>
          Traffic Simulation
        </NavLink>
        <NavLink
          to="/dashboard/control"
          onClick={handleNavClick}
          className={({ isActive }) =>
            `block px-4 py-3 mb-2 rounded-lg font-medium transition ${
              isActive
                ? 'bg-signal bg-opacity-20 text-signal'
                : 'text-gray-300 hover:bg-gray-800'
            }`
          }
        >
          <svg className="inline-block w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
          </svg>
          RL Control Panel
        </NavLink>
        <NavLink
          to="/dashboard/analytics"
          onClick={handleNavClick}
          className={({ isActive }) =>
            `block px-4 py-3 mb-2 rounded-lg font-medium transition ${
              isActive
                ? 'bg-signal bg-opacity-20 text-signal'
                : 'text-gray-300 hover:bg-gray-800'
            }`
          }
        >
          <svg className="inline-block w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
          </svg>
          Performance Analytics
        </NavLink>
      </nav>
      <div className="p-4 border-t border-gray-700 space-y-4">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-signal rounded-full flex items-center justify-center text-midnight font-bold">RS</div>
          <div className="ml-3">
            <p className="text-sm font-medium">Research System</p>
            <p className="text-xs text-gray-400">v2.1.0</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-traffic bg-opacity-20 hover:bg-opacity-30 text-traffic rounded-lg font-medium transition mt-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </aside>
    </>
  )
}

export default Sidebar

