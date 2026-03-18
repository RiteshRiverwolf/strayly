import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api/client'

function Notifications() {
  const { userId } = useParams()
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadNotifications()
  }, [userId])

  const loadNotifications = async () => {
    try {
      setLoading(true)
      const data = await api.getNotifications(userId)
      setNotifications(data)
    } catch (error) {
      console.error('Error loading notifications:', error)
      alert('Failed to load notifications')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-800 rounded-2xl shadow-2xl p-6 mb-8">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-extrabold flex items-center gap-2 text-white drop-shadow-lg">
            <span>🔔</span>
            <span>Notifications</span>
          </h2>
          <Link
            to="/"
            className="text-white hover:text-yellow-300 font-bold flex items-center gap-2 hover:underline transition-all drop-shadow-md"
          >
            ← Back to Home
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Loading notifications...</p>
        </div>
      ) : notifications.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No notifications found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notif) => (
            <Link
              key={notif.id}
              to={`/posts/${notif.postId}`}
              className="block bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">{notif.message}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(notif.createdAt).toLocaleString()}
                  </p>
                </div>
                {!notif.read && (
                  <span className="ml-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-md animate-pulse">
                    NEW
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Notifications

