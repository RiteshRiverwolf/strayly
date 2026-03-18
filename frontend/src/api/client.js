const API_BASE_URL = 'http://localhost:3001';

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Remove Content-Type for FormData (for file uploads)
  if (options.body instanceof FormData) {
    delete config.headers['Content-Type'];
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export const api = {
  // Posts
  getPosts: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return request(`/posts${params ? `?${params}` : ''}`);
  },
  
  getPost: (id) => {
    return request(`/posts/${id}`);
  },
  
  createPost: (formData) => {
    return request('/posts', {
      method: 'POST',
      body: formData,
    });
  },
  
  acceptPost: (id, volunteer) => {
    return request(`/posts/${id}/accept`, {
      method: 'POST',
      body: JSON.stringify({ volunteer }),
    });
  },
  
  addUpdate: (id, message) => {
    return request(`/posts/${id}/updates`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  },
  
  updateStatus: (id, status) => {
    return request(`/posts/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
  
  // Notifications
  getNotifications: (userId) => {
    return request(`/notifications/${userId}`);
  },
};

