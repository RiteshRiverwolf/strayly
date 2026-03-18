import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../api/client'
import MapPreview from '../components/MapPreview'

function PostDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updateMessage, setUpdateMessage] = useState('')
  const [volunteerName, setVolunteerName] = useState('')
  const [volunteerPhone, setVolunteerPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadPost()
  }, [id])

  const loadPost = async () => {
    try {
      setLoading(true)
      const data = await api.getPost(id)
      setPost(data)
    } catch (error) {
      console.error('Error loading post:', error)
      alert('Failed to load post')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleAccept = async () => {
    if (!volunteerName || !volunteerPhone) {
      alert('Please enter your name and phone number')
      return
    }

    try {
      setSubmitting(true)
      await api.acceptPost(id, {
        name: volunteerName,
        phone: volunteerPhone
      })
      loadPost()
      setVolunteerName('')
      setVolunteerPhone('')
    } catch (error) {
      console.error('Error accepting post:', error)
      alert(error.message || 'Failed to accept post')
    } finally {
      setSubmitting(false)
    }
  }

  const handleAddUpdate = async (e) => {
    e.preventDefault()
    if (!updateMessage.trim()) {
      return
    }

    try {
      setSubmitting(true)
      await api.addUpdate(id, updateMessage)
      setUpdateMessage('')
      loadPost()
    } catch (error) {
      console.error('Error adding update:', error)
      alert(error.message || 'Failed to add update')
    } finally {
      setSubmitting(false)
    }
  }

  const handleStatusChange = async (status) => {
    try {
      setSubmitting(true)
      await api.updateStatus(id, status)
      loadPost()
    } catch (error) {
      console.error('Error updating status:', error)
      alert(error.message || 'Failed to update status')
    } finally {
      setSubmitting(false)
    }
  }

  const getStatusBadge = (status) => {
    const badges = {
      open: 'bg-green-100 text-green-800',
      in_progress: 'bg-yellow-100 text-yellow-800',
      resolved: 'bg-gray-100 text-gray-800'
    }
    return badges[status] || 'bg-gray-100 text-gray-800'
  }

  const getUrgencyBadge = (urgency) => {
    const badges = {
      low: 'bg-blue-100 text-blue-800',
      medium: 'bg-orange-100 text-orange-800',
      high: 'bg-red-100 text-red-800'
    }
    return badges[urgency] || 'bg-gray-100 text-gray-800'
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-center text-gray-500">Loading...</p>
      </div>
    )
  }

  if (!post) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate('/')}
        className="mb-6 text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-2 hover:underline transition-all"
      >
        ← Back to Home
      </button>

      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
        {post.photoUrl && (
          <img
            src={`http://localhost:3001${post.photoUrl}`}
            alt={post.title}
            className="w-full h-64 object-cover"
          />
        )}

        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
            <div className="flex gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(post.status)}`}>
                {post.status.replace('_', ' ').toUpperCase()}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyBadge(post.urgency)}`}>
                {post.urgency.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="mb-4">
            <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">
              {post.helpType}
            </span>
          </div>

          <p className="text-gray-700 mb-6 whitespace-pre-wrap">{post.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
              <p className="text-gray-600">{post.location.address || 'Location provided'}</p>
              {post.location.lat && post.location.lng && (
                <MapPreview lat={post.location.lat} lng={post.location.lng} />
              )}
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Posted By</h3>
              <p className="text-gray-600">{post.createdBy.name}</p>
              <p className="text-gray-600">{post.createdBy.phone}</p>
            </div>

            {post.acceptedBy && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Accepted By</h3>
                <p className="text-gray-600">{post.acceptedBy.name}</p>
                <p className="text-gray-600">{post.acceptedBy.phone}</p>
              </div>
            )}
          </div>

          {post.status === 'open' && !post.acceptedBy && (
            <div className="bg-gradient-to-r from-primary-50 to-purple-50 p-6 rounded-xl mb-6 border-2 border-primary-200">
              <h3 className="font-bold text-gray-900 mb-4 text-lg flex items-center gap-2">
                <span>🤝</span>
                <span>Accept This Request</span>
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={volunteerName}
                  onChange={(e) => setVolunteerName(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="tel"
                  placeholder="Your Phone"
                  value={volunteerPhone}
                  onChange={(e) => setVolunteerPhone(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={handleAccept}
                disabled={submitting}
                className="bg-gradient-to-r from-primary-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-primary-700 hover:to-purple-700 transition-all disabled:opacity-50 font-bold shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {submitting ? '⏳ Accepting...' : '✨ Accept Request'}
              </button>
            </div>
          )}

          {post.status !== 'open' && (
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Progress Updates</h3>
              {post.updates.length === 0 ? (
                <p className="text-gray-500">No updates yet</p>
              ) : (
                <div className="space-y-3">
                  {post.updates.map((update, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700">{update.message}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(update.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleAddUpdate} className="mt-4">
                <textarea
                  value={updateMessage}
                  onChange={(e) => setUpdateMessage(e.target.value)}
                  placeholder="Add a progress update..."
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 mb-2"
                />
                <button
                  type="submit"
                  disabled={submitting || !updateMessage.trim()}
                  className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
                >
                  Add Update
                </button>
              </form>
            </div>
          )}

          {post.status !== 'resolved' && post.acceptedBy && (
            <div className="flex gap-4">
              {post.status === 'open' && (
                <button
                  onClick={() => handleStatusChange('in_progress')}
                  disabled={submitting}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all disabled:opacity-50 font-bold shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  ⏳ Mark In Progress
                </button>
              )}
              <button
                onClick={() => handleStatusChange('resolved')}
                disabled={submitting}
                className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-3 rounded-xl hover:from-emerald-600 hover:to-green-700 transition-all disabled:opacity-50 font-bold shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                ✅ Mark Resolved
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PostDetails

