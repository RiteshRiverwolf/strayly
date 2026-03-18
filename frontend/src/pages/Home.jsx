import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import PostCard from '../components/PostCard'
import Filters from '../components/Filters'

function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({})

  useEffect(() => {
    loadPosts()
  }, [filters])

  const loadPosts = async () => {
    try {
      setLoading(true)
      const data = await api.getPosts(filters)
      setPosts(data)
    } catch (error) {
      console.error('Error loading posts:', error)
      alert('Failed to load posts')
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-800 rounded-2xl shadow-2xl p-8 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-white drop-shadow-lg">🐾 Help Stray Dogs</h1>
            <p className="text-lg md:text-xl text-white font-medium drop-shadow-md">Join our community to rescue and care for stray dogs in need</p>
          </div>
          <Link
            to="/create"
            className="bg-white text-blue-700 hover:bg-yellow-50 px-8 py-4 rounded-xl text-lg font-bold transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-105 transform"
          >
            ✨ Post New Request
          </Link>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>📋</span>
          <span>Active Help Requests</span>
        </h2>
        <Filters onFilterChange={handleFilterChange} />
      </div>

      {loading ? (
        <div className="text-center py-16">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent mb-4"></div>
          <p className="text-gray-600 text-lg">Loading posts...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
          <div className="text-6xl mb-4">🐕</div>
          <p className="text-gray-600 text-xl font-semibold">No posts found</p>
          <p className="text-gray-500 mt-2">Be the first to help a stray dog in need!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home

