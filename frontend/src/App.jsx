import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import CreatePost from './pages/CreatePost'
import PostDetails from './pages/PostDetails'
import Notifications from './pages/Notifications'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <nav className="bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-white hover:text-yellow-300 transition-colors flex items-center gap-2 drop-shadow-lg">
                <span>🐕</span>
                <span className="font-extrabold">Strayly</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Link to="/" className="text-white font-semibold hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-all duration-200 drop-shadow-md">
                Home
              </Link>
              <Link to="/create" className="bg-white text-blue-700 hover:bg-yellow-50 px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 shadow-md hover:shadow-lg">
                ✨ Post Request
              </Link>
              <Link to="/notifications/101" className="text-white font-semibold hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-all duration-200 relative drop-shadow-md">
                🔔 Notifications
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/posts/:id" element={<PostDetails />} />
        <Route path="/notifications/:userId" element={<Notifications />} />
      </Routes>
    </div>
  )
}

export default App

