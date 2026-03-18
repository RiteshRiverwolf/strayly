import { useState } from 'react'

function Filters({ onFilterChange }) {
  const [filters, setFilters] = useState({
    status: '',
    urgency: '',
    helpType: ''
  })

  const handleChange = (e) => {
    const newFilters = {
      ...filters,
      [e.target.name]: e.target.value
    }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    const emptyFilters = { status: '', urgency: '', helpType: '' }
    setFilters(emptyFilters)
    onFilterChange({})
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            name="status"
            value={filters.status}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white font-medium"
          >
            <option value="">All</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Urgency
          </label>
          <select
            name="urgency"
            value={filters.urgency}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white font-medium"
          >
            <option value="">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Help Type
          </label>
          <select
            name="helpType"
            value={filters.helpType}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all bg-white font-medium"
          >
            <option value="">All</option>
            <option value="medical">Medical</option>
            <option value="rescue">Rescue</option>
            <option value="shelter">Shelter</option>
            <option value="food">Food</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            onClick={clearFilters}
            className="w-full bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 px-4 py-2.5 rounded-xl hover:from-gray-300 hover:to-gray-400 transition-all font-semibold shadow-md hover:shadow-lg transform hover:scale-105"
          >
            🔄 Clear Filters
          </button>
        </div>
      </div>
    </div>
  )
}

export default Filters

