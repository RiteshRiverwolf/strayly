const { readJSON, writeJSON, getNextId, DATA_DIR } = require('../utils/fileHandler');
const { findUsersWithinRadius } = require('../utils/geoUtils');
const path = require('path');

/**
 * Create a new help request post
 */
async function createPost(req, res) {
  try {
    // Support both JSON and FormData
    // For FormData (multer), nested fields come as 'location[lat]'
    // For JSON, they come as req.body.location.lat
    const title = req.body.title;
    const description = req.body.description;
    const helpType = req.body.helpType;
    const urgency = req.body.urgency;
    
    // Parse nested location object (supports both JSON and FormData)
    const location = req.body.location || {};
    const locationParsed = {
      address: req.body['location[address]'] || location.address || '',
      lat: req.body['location[lat]'] || location.lat,
      lng: req.body['location[lng]'] || location.lng
    };
    
    // Parse nested createdBy object (supports both JSON and FormData)
    const createdByRaw = req.body.createdBy || {};
    const createdBy = {
      name: req.body['createdBy[name]'] || createdByRaw.name,
      phone: req.body['createdBy[phone]'] || createdByRaw.phone
    };
    
    // Validation
    if (!title || !description || !helpType || !urgency || !locationParsed.lat || !locationParsed.lng || !createdBy.name || !createdBy.phone) {
      return res.status(400).json({ 
        error: 'Missing required fields: title, description, helpType, urgency, location (lat, lng), createdBy (name, phone)' 
      });
    }
    
    // Handle file upload (if any)
    let photoUrl = null;
    if (req.file) {
      photoUrl = `/uploads/${req.file.filename}`;
    }
    
    // Read existing posts
    const posts = readJSON('posts.json');
    
    // Create new post
    const newPost = {
      id: getNextId(posts),
      title,
      description,
      helpType,
      urgency,
      photoUrl,
      location: {
        address: locationParsed.address || '',
        lat: parseFloat(locationParsed.lat),
        lng: parseFloat(locationParsed.lng)
      },
      status: 'open',
      createdBy: {
        name: createdBy.name,
        phone: createdBy.phone
      },
      acceptedBy: null,
      updates: [],
      createdAt: new Date().toISOString()
    };
    
    posts.push(newPost);
    writeJSON('posts.json', posts);
    
    // Find nearby users and create notifications
    const users = readJSON('users.json');
    const nearbyUsers = findUsersWithinRadius(
      users,
      newPost.location.lat,
      newPost.location.lng,
      10
    );
    
    // Create notifications for nearby users
    if (nearbyUsers.length > 0) {
      const notifications = readJSON('notifications.json');
      nearbyUsers.forEach(user => {
        notifications.push({
          id: getNextId(notifications),
          userId: user.id,
          postId: newPost.id,
          message: `A dog needs help within 10 km: ${newPost.title}`,
          read: false,
          createdAt: new Date().toISOString()
        });
      });
      writeJSON('notifications.json', notifications);
    }
    
    res.status(201).json(newPost);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * Get all posts with optional filters
 */
function getAllPosts(req, res) {
  try {
    let posts = readJSON('posts.json');
    
    // Apply filters
    const { status, urgency, helpType } = req.query;
    
    if (status) {
      posts = posts.filter(post => post.status === status);
    }
    
    if (urgency) {
      posts = posts.filter(post => post.urgency === urgency);
    }
    
    if (helpType) {
      posts = posts.filter(post => post.helpType === helpType);
    }
    
    // Sort by creation date (newest first)
    posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.json(posts);
  } catch (error) {
    console.error('Error getting posts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * Get single post by ID
 */
function getPostById(req, res) {
  try {
    const { id } = req.params;
    const posts = readJSON('posts.json');
    const post = posts.find(p => p.id === parseInt(id));
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(post);
  } catch (error) {
    console.error('Error getting post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * Accept a help request
 */
function acceptPost(req, res) {
  try {
    const { id } = req.params;
    const { volunteer } = req.body;
    
    if (!volunteer || !volunteer.name || !volunteer.phone) {
      return res.status(400).json({ 
        error: 'Volunteer must include name and phone' 
      });
    }
    
    const posts = readJSON('posts.json');
    const postIndex = posts.findIndex(p => p.id === parseInt(id));
    
    if (postIndex === -1) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    if (posts[postIndex].status !== 'open') {
      return res.status(400).json({ 
        error: 'Post is not open for acceptance' 
      });
    }
    
    posts[postIndex].status = 'in_progress';
    posts[postIndex].acceptedBy = {
      name: volunteer.name,
      phone: volunteer.phone
    };
    
    writeJSON('posts.json', posts);
    
    res.json(posts[postIndex]);
  } catch (error) {
    console.error('Error accepting post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * Add progress update to a post
 */
function addUpdate(req, res) {
  try {
    const { id } = req.params;
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Update message is required' });
    }
    
    const posts = readJSON('posts.json');
    const postIndex = posts.findIndex(p => p.id === parseInt(id));
    
    if (postIndex === -1) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    const update = {
      message,
      createdAt: new Date().toISOString()
    };
    
    posts[postIndex].updates.push(update);
    writeJSON('posts.json', posts);
    
    res.json(posts[postIndex]);
  } catch (error) {
    console.error('Error adding update:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * Update post status
 */
function updateStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const validStatuses = ['open', 'in_progress', 'resolved'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ 
        error: `Status must be one of: ${validStatuses.join(', ')}` 
      });
    }
    
    const posts = readJSON('posts.json');
    const postIndex = posts.findIndex(p => p.id === parseInt(id));
    
    if (postIndex === -1) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    posts[postIndex].status = status;
    writeJSON('posts.json', posts);
    
    res.json(posts[postIndex]);
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  acceptPost,
  addUpdate,
  updateStatus
};

