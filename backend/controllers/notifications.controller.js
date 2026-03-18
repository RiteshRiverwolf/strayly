const { readJSON } = require('../utils/fileHandler');

/**
 * Get notifications for a user
 */
function getUserNotifications(req, res) {
  try {
    const { userId } = req.params;
    const notifications = readJSON('notifications.json');
    
    const userNotifications = notifications.filter(
      notif => notif.userId === parseInt(userId)
    );
    
    // Sort by creation date (newest first)
    userNotifications.sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
    
    res.json(userNotifications);
  } catch (error) {
    console.error('Error getting notifications:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  getUserNotifications
};

