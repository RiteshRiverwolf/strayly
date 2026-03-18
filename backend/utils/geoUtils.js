/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return distance;
}

/**
 * Convert degrees to radians
 */
function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}

/**
 * Find users within radius (in km) of a given location
 */
function findUsersWithinRadius(users, centerLat, centerLng, radiusKm = 10) {
  if (!Array.isArray(users)) {
    return [];
  }
  
  return users.filter(user => {
    if (!user.location || !user.location.lat || !user.location.lng) {
      return false;
    }
    
    if (!user.alertsEnabled) {
      return false;
    }
    
    const distance = calculateDistance(
      centerLat,
      centerLng,
      user.location.lat,
      user.location.lng
    );
    
    return distance <= radiusKm;
  });
}

module.exports = {
  calculateDistance,
  findUsersWithinRadius
};

