import { Link } from 'react-router-dom'

function PostCard({ post }) {
  const getStatusBadge = (status) => {
    const badges = {
      open: 'bg-emerald-500 text-white',
      in_progress: 'bg-amber-500 text-white',
      resolved: 'bg-slate-500 text-white'
    }
    return badges[status] || 'bg-gray-500 text-white'
  }

  const getUrgencyBadge = (urgency) => {
    const badges = {
      low: 'bg-blue-500 text-white',
      medium: 'bg-orange-500 text-white',
      high: 'bg-red-500 text-white'
    }
    return badges[urgency] || 'bg-gray-500 text-white'
  }

  return (
    <Link to={`/posts/${post.id}`} className="block group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
        {post.photoUrl ? (
          <div className="relative h-48 overflow-hidden">
            <img
              src={`http://localhost:3001${post.photoUrl}`}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${getStatusBadge(post.status)}`}>
                {post.status.replace('_', ' ').toUpperCase()}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${getUrgencyBadge(post.urgency)}`}>
                {post.urgency.toUpperCase()}
              </span>
            </div>
          </div>
        ) : (
          <div className="h-48 bg-gradient-to-br from-primary-200 to-purple-200 flex items-center justify-center">
            <div className="text-6xl">🐕</div>
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${getStatusBadge(post.status)}`}>
                {post.status.replace('_', ' ').toUpperCase()}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${getUrgencyBadge(post.urgency)}`}>
                {post.urgency.toUpperCase()}
              </span>
            </div>
          </div>
        )}
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-2 mb-3 group-hover:text-primary-600 transition-colors">
            {post.title}
          </h3>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
            {post.description}
          </p>
          
          <div className="flex items-center justify-between mb-3">
            <span className="bg-gradient-to-r from-primary-100 to-purple-100 text-primary-700 px-3 py-1.5 rounded-full text-xs font-semibold">
              {post.helpType.toUpperCase()}
            </span>
            <span className="text-xs text-gray-500 font-medium">
              📅 {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>
          
          {post.location.address && (
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
              <span className="text-lg">📍</span>
              <span className="truncate">{post.location.address}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}

export default PostCard

