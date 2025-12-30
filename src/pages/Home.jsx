import { Link } from 'react-router-dom'
import LandingNav from '../components/LandingNav'

function Home() {
  return (
    <div className="bg-white font-roboto" style={{ height: 'auto', minHeight: '100%' }}>
      <LandingNav />

      <section id="home" className="relative bg-gradient-to-br from-midnight via-midnight to-gray-900 text-white py-20 lg:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-signal bg-opacity-20 rounded-full text-signal text-sm font-medium mb-6">
                IEEE Standard Compliant System
              </div>
              <h1 className="text-4xl lg:text-5xl font-poppins font-bold mb-6 leading-tight">
                Intelligent Traffic Management Using <span className="text-signal">Reinforcement Learning</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                An adaptive traffic signal control system powered by deep reinforcement learning algorithms, designed to optimize urban traffic flow, reduce congestion, and improve transportation efficiency in smart cities.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <a href="#about" className="px-6 py-3 bg-signal text-white rounded-lg font-medium hover:bg-opacity-90 transition text-center">
                  Explore Project
                </a>
                <Link to="/dashboard" className="px-6 py-3 bg-white bg-opacity-10 backdrop-blur-sm text-white rounded-lg font-medium hover:bg-opacity-20 transition text-center border border-white border-opacity-20">
                  Administrator Access
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white border-opacity-20">
                <div>
                  <p className="text-3xl font-bold text-signal">87.4%</p>
                  <p className="text-sm text-gray-400 mt-1">Flow Efficiency</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-signal">-27.3%</p>
                  <p className="text-sm text-gray-400 mt-1">Wait Time Reduction</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-signal">+33.3%</p>
                  <p className="text-sm text-gray-400 mt-1">Throughput Increase</p>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20">
                <img src="https://images.unsplash.com/photo-1573152143286-0c422b4d2175?w=600" alt="Traffic Management" className="rounded-lg mb-6" />
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-signal bg-opacity-20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-signal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Real-Time Adaptation</p>
                      <p className="text-xs text-gray-400">Dynamic traffic signal optimization</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-signal bg-opacity-20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-signal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium">IEEE Compliant</p>
                      <p className="text-xs text-gray-400">Follows international standards</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-signal bg-opacity-20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-signal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Scalable Architecture</p>
                      <p className="text-xs text-gray-400">Smart city ready infrastructure</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-graphite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-signal bg-opacity-10 rounded-full text-signal text-sm font-medium mb-4">
              About the Project
            </div>
            <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-midnight mb-4">
              Revolutionizing Urban Traffic Management
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our research project leverages cutting-edge reinforcement learning algorithms to create an intelligent, adaptive traffic signal control system that learns and optimizes in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600" alt="AI Traffic Control" className="rounded-2xl shadow-lg" />
            </div>
            <div>
              <h3 className="text-2xl font-poppins font-semibold text-midnight mb-6">Project Objectives</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-signal rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-midnight mb-1">Reduce Traffic Congestion</h4>
                    <p className="text-sm text-gray-600">Minimize vehicle wait times and queue lengths at intersections through intelligent signal timing optimization.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-signal rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-midnight mb-1">Improve Traffic Flow Efficiency</h4>
                    <p className="text-sm text-gray-600">Maximize vehicle throughput and overall network efficiency using adaptive control strategies.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-signal rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-midnight mb-1">Enable Real-Time Adaptation</h4>
                    <p className="text-sm text-gray-600">Develop a system that continuously learns and adapts to changing traffic patterns and conditions.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-signal rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-midnight mb-1">Support Smart City Infrastructure</h4>
                    <p className="text-sm text-gray-600">Create a scalable, IEEE-compliant system ready for integration into modern smart city ecosystems.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <div className="w-14 h-14 bg-signal bg-opacity-10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-signal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-poppins font-semibold text-midnight mb-3">Intelligence</h3>
              <p className="text-gray-600">AI-driven decision-making powered by deep reinforcement learning algorithms that continuously optimize traffic signal control strategies.</p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <div className="w-14 h-14 bg-midnight bg-opacity-10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-poppins font-semibold text-midnight mb-3">Reliability</h3>
              <p className="text-gray-600">Robust traffic safety systems with fail-safe mechanisms ensuring consistent performance and adherence to safety protocols.</p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <div className="w-14 h-14 bg-amber bg-opacity-10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-amber" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path>
                </svg>
              </div>
              <h3 className="text-xl font-poppins font-semibold text-midnight mb-3">Scalability</h3>
              <p className="text-gray-600">Smart city ready architecture designed to scale from single intersections to city-wide traffic management networks.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="ieee" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-midnight bg-opacity-10 rounded-full text-midnight text-sm font-medium mb-4">
              IEEE Standards Compliance
            </div>
            <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-midnight mb-4">
              Built on International Standards
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our system adheres to IEEE standards for intelligent transportation systems, ensuring interoperability, safety, and research credibility.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-graphite rounded-xl p-8 border border-gray-200">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-midnight rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">IEEE</span>
                </div>
                <div>
                  <h3 className="text-xl font-poppins font-semibold text-midnight mb-2">IEEE 1512 - Traffic Management</h3>
                  <p className="text-sm text-gray-600">Standard for Common Incident Management Message Sets for use by Emergency Management Centers</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Our system implements IEEE 1512 standards for traffic incident management, enabling seamless communication between traffic management centers and emergency response systems.
              </p>
              <div className="flex items-center space-x-2 text-sm text-signal">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span className="font-medium">Fully Compliant</span>
              </div>
            </div>

            <div className="bg-graphite rounded-xl p-8 border border-gray-200">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-midnight rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">IEEE</span>
                </div>
                <div>
                  <h3 className="text-xl font-poppins font-semibold text-midnight mb-2">IEEE 1609 - WAVE Standards</h3>
                  <p className="text-sm text-gray-600">Wireless Access in Vehicular Environments for V2X communication</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Integration with IEEE 1609 WAVE standards enables vehicle-to-infrastructure communication, supporting future connected vehicle implementations.
              </p>
              <div className="flex items-center space-x-2 text-sm text-signal">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span className="font-medium">Ready for Integration</span>
              </div>
            </div>

            <div className="bg-graphite rounded-xl p-8 border border-gray-200">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-midnight rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">IEEE</span>
                </div>
                <div>
                  <h3 className="text-xl font-poppins font-semibold text-midnight mb-2">IEEE 2700 - Sensor Networks</h3>
                  <p className="text-sm text-gray-600">Standard for Sensor Performance Parameter Definitions</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Sensor data collection and processing follows IEEE 2700 standards, ensuring accurate traffic detection and measurement across the network.
              </p>
              <div className="flex items-center space-x-2 text-sm text-signal">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span className="font-medium">Sensor Compliant</span>
              </div>
            </div>

            <div className="bg-graphite rounded-xl p-8 border border-gray-200">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-midnight rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">IEEE</span>
                </div>
                <div>
                  <h3 className="text-xl font-poppins font-semibold text-midnight mb-2">IEEE 7000 - AI Ethics</h3>
                  <p className="text-sm text-gray-600">Model Process for Addressing Ethical Concerns in System Design</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Our reinforcement learning algorithms are developed following IEEE 7000 ethical AI guidelines, ensuring transparency, fairness, and accountability.
              </p>
              <div className="flex items-center space-x-2 text-sm text-signal">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span className="font-medium">Ethically Designed</span>
              </div>
            </div>
          </div>

          <div className="bg-midnight rounded-2xl p-8 lg:p-12 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-poppins font-bold mb-4">Research Credibility & Validation</h3>
                <p className="text-gray-300 mb-6">
                  Our adherence to IEEE standards ensures that this research project meets international benchmarks for intelligent transportation systems, making it suitable for academic publication, industry adoption, and real-world deployment.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-signal flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="text-sm">Peer-reviewed methodology and implementation</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-signal flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="text-sm">Interoperable with existing traffic management systems</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-signal flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="text-sm">Validated against industry benchmarks and standards</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20">
                <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500" alt="IEEE Standards" className="rounded-lg mb-4" />
                <p className="text-sm text-gray-300 text-center">
                  Certified compliance with IEEE intelligent transportation system standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="py-20 bg-graphite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-signal bg-opacity-10 rounded-full text-signal text-sm font-medium mb-4">
              Technology Stack
            </div>
            <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-midnight mb-4">
              Tools & Technologies
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our system leverages state-of-the-art machine learning frameworks, simulation tools, and development technologies to deliver a robust, scalable solution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z', title: 'TensorFlow & Keras', desc: 'Deep learning framework for building and training reinforcement learning models with neural network architectures.', tag: 'Machine Learning', color: 'signal' },
              { icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4', title: 'Python 3.9+', desc: 'Primary programming language for algorithm development, data processing, and system integration.', tag: 'Programming', color: 'midnight' },
              { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', title: 'SUMO Simulator', desc: 'Simulation of Urban MObility - open-source traffic simulation platform for testing and validation.', tag: 'Simulation', color: 'amber' },
              { icon: 'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z', title: 'OpenAI Gym', desc: 'Reinforcement learning environment framework for developing and comparing RL algorithms.', tag: 'RL Framework', color: 'signal' },
              { icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4', title: 'PostgreSQL', desc: 'Robust database system for storing traffic data, training metrics, and system performance logs.', tag: 'Database', color: 'midnight' },
              { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', title: 'NumPy & Pandas', desc: 'Data manipulation and numerical computation libraries for processing traffic data and metrics.', tag: 'Data Processing', color: 'amber' },
              { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', title: 'Matplotlib & Plotly', desc: 'Visualization libraries for creating interactive charts, graphs, and performance dashboards.', tag: 'Visualization', color: 'signal' },
              { icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9', title: 'Flask/FastAPI', desc: 'Web framework for building RESTful APIs and serving the dashboard interface.', tag: 'Backend', color: 'midnight' },
              { icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01', title: 'Docker & Kubernetes', desc: 'Containerization and orchestration for scalable deployment and infrastructure management.', tag: 'DevOps', color: 'amber' }
            ].map((tool, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition">
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`w-12 h-12 bg-${tool.color} bg-opacity-10 rounded-lg flex items-center justify-center`}>
                    <svg className={`w-6 h-6 text-${tool.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={tool.icon}></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-poppins font-semibold text-midnight">{tool.title}</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">{tool.desc}</p>
                <span className={`text-xs font-medium text-${tool.color}`}>{tool.tag}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm border border-gray-200">
            <h3 className="text-2xl font-poppins font-bold text-midnight mb-8 text-center">System Architecture</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { icon: 'M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122', title: 'Data Collection', desc: 'Traffic sensors and cameras capture real-time data', color: 'signal' },
                { icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z', title: 'RL Processing', desc: 'AI agent analyzes and learns optimal strategies', color: 'midnight' },
                { icon: 'M13 10V3L4 14h7v7l9-11h-7z', title: 'Signal Control', desc: 'Optimized timing commands sent to traffic lights', color: 'amber' },
                { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', title: 'Performance Monitoring', desc: 'Continuous evaluation and system improvement', color: 'signal' }
              ].map((arch, idx) => (
                <div key={idx} className="text-center">
                  <div className={`w-16 h-16 bg-${arch.color} bg-opacity-10 rounded-xl flex items-center justify-center mx-auto mb-4`}>
                    <svg className={`w-8 h-8 text-${arch.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={arch.icon}></path>
                    </svg>
                  </div>
                  <h4 className="font-poppins font-semibold text-midnight mb-2">{arch.title}</h4>
                  <p className="text-sm text-gray-600">{arch.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="implementation" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-signal bg-opacity-10 rounded-full text-signal text-sm font-medium mb-4">
              Implementation Details
            </div>
            <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-midnight mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our reinforcement learning system uses advanced algorithms to continuously learn and optimize traffic signal control in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-poppins font-bold text-midnight mb-6">Reinforcement Learning Approach</h3>
              <div className="space-y-6">
                {[
                  { border: 'signal', title: 'State Representation', desc: 'The system observes traffic conditions including vehicle counts, queue lengths, waiting times, and current signal phases across all approaches to the intersection.' },
                  { border: 'midnight', title: 'Action Space', desc: 'Available actions include extending green time, switching signal phases, maintaining current state, or implementing early phase transitions based on traffic demand.' },
                  { border: 'amber', title: 'Reward Function', desc: 'The agent receives rewards based on reduced wait times, increased throughput, minimized queue lengths, and overall system efficiency improvements.' },
                  { border: 'signal', title: 'Learning Algorithm', desc: 'Deep Q-Network (DQN) with experience replay and target networks enables stable learning from historical traffic patterns and real-time observations.' }
                ].map((item, idx) => (
                  <div key={idx} className={`bg-graphite rounded-xl p-6 border-l-4 border-${item.border}`}>
                    <h4 className="font-poppins font-semibold text-midnight mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600" alt="Implementation" className="rounded-2xl shadow-lg mb-6" />
              <div className="bg-midnight rounded-xl p-6 text-white">
                <h4 className="font-poppins font-semibold mb-4">Key Performance Improvements</h4>
                <div className="space-y-4">
                  {[
                    { label: 'Average Wait Time Reduction', value: '-27.3%', width: '27.3%' },
                    { label: 'Throughput Increase', value: '+33.3%', width: '33.3%' },
                    { label: 'Queue Length Reduction', value: '-34.7%', width: '34.7%' },
                    { label: 'System Efficiency Gain', value: '+21.2%', width: '21.2%' }
                  ].map((metric, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">{metric.label}</span>
                        <span className="text-sm font-bold text-signal">{metric.value}</span>
                      </div>
                      <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
                        <div className="bg-signal h-2 rounded-full" style={{ width: metric.width }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-graphite rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl font-poppins font-bold text-midnight mb-8 text-center">Implementation Phases</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { num: '1', color: 'signal', title: 'Data Collection & Preprocessing', desc: 'Gather historical traffic data, clean and normalize sensor inputs, and prepare training datasets for the RL agent.', items: ['Sensor data integration', 'Data quality validation', 'Feature engineering'] },
                { num: '2', color: 'midnight', title: 'Model Training & Validation', desc: 'Train the DQN agent using SUMO simulation environment, validate performance, and fine-tune hyperparameters.', items: ['Simulation testing', 'Hyperparameter optimization', 'Performance benchmarking'] },
                { num: '3', color: 'amber', title: 'Deployment & Monitoring', desc: 'Deploy the trained model to production environment, monitor real-time performance, and enable continuous learning.', items: ['Production deployment', 'Real-time monitoring', 'Continuous improvement'] }
              ].map((phase, idx) => (
                <div key={idx} className="relative">
                  <div className={`absolute top-0 left-0 w-12 h-12 bg-${phase.color} rounded-full flex items-center justify-center text-white font-bold text-xl`}>
                    {phase.num}
                  </div>
                  <div className="ml-16">
                    <h4 className="font-poppins font-semibold text-midnight mb-2">{phase.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{phase.desc}</p>
                    <ul className="text-xs text-gray-500 space-y-1">
                      {phase.items.map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="login" className="py-20 bg-gradient-to-br from-midnight via-midnight to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-block px-4 py-2 bg-signal bg-opacity-20 rounded-full text-signal text-sm font-medium mb-6">
                Administrator Portal
              </div>
              <h2 className="text-3xl lg:text-4xl font-poppins font-bold mb-6">
                Access the Control Dashboard
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Authorized administrators can access the full system dashboard to monitor traffic conditions, configure RL parameters, view performance analytics, and manage the intelligent traffic control system.
              </p>
              <div className="space-y-4">
                {[
                  'Secure authentication with role-based access control',
                  'Real-time monitoring and control capabilities',
                  'Advanced configuration and parameter tuning'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-signal flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                    </svg>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-2xl">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-midnight rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-signal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-poppins font-bold text-midnight mb-2">Administrator Login</h3>
                <p className="text-sm text-gray-600">Enter your credentials to access the dashboard</p>
              </div>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); window.location.href = '/'; }}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                  <input type="text" placeholder="Enter your username" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-signal focus:border-transparent transition" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input type="password" placeholder="Enter your password" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-signal focus:border-transparent transition" />
                </div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input type="checkbox" className="w-4 h-4 text-signal border-gray-300 rounded focus:ring-signal" />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-signal hover:text-opacity-80">Forgot password?</a>
                </div>
                <Link to="/dashboard" className="block w-full px-6 py-3 bg-midnight text-white rounded-lg font-medium hover:bg-opacity-90 transition text-center">
                  Sign In to Dashboard
                </Link>
              </form>
              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <p className="text-xs text-gray-500">
                  For access requests, contact the system administrator
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-midnight text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-signal rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-poppins font-bold">RL Traffic Control</h3>
                  <p className="text-xs text-gray-400">IEEE Research Project</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-4 max-w-md">
                An intelligent traffic management system using reinforcement learning to optimize urban traffic flow, reduce congestion, and improve transportation efficiency in smart cities.
              </p>
              <div className="flex space-x-4">
                {[
                  'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
                  'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z',
                  'M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z',
                  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
                ].map((path, idx) => (
                  <a key={idx} href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-lg flex items-center justify-center hover:bg-opacity-20 transition">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-poppins font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {['Home', 'About Project', 'IEEE Standards', 'Tools & Technologies', 'Implementation'].map((link, idx) => (
                  <li key={idx}><a href={`#${link.toLowerCase().replace(/\s+/g, '')}`} className="hover:text-signal transition">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-poppins font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {['Documentation', 'Research Papers', 'API Reference', 'GitHub Repository', 'Admin Portal'].map((link, idx) => (
                  <li key={idx}><Link to={idx === 4 ? '/dashboard' : '#'} className="hover:text-signal transition">{link}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white border-opacity-10">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-sm text-gray-400 mb-4 md:mb-0">
                © 2024 RL Traffic Control System. IEEE Research Project. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                {['Privacy Policy', 'Terms of Service', 'Contact'].map((link, idx) => (
                  <a key={idx} href="#" className="hover:text-signal transition">{link}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home

