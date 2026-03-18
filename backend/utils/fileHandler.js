const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

/**
 * Read JSON file from data directory
 */
function readJSON(filename) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    if (!fs.existsSync(filePath)) {
      // Initialize with empty array/object based on filename
      const initialData = filename.includes('notifications') || 
                         filename.includes('posts') || 
                         filename.includes('users') ? [] : {};
      writeJSON(filename, initialData);
      return initialData;
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    throw error;
  }
}

/**
 * Write JSON file to data directory
 */
function writeJSON(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    throw error;
  }
}

/**
 * Get next ID from array of objects
 */
function getNextId(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return 1;
  }
  const maxId = Math.max(...items.map(item => item.id || 0));
  return maxId + 1;
}

module.exports = {
  readJSON,
  writeJSON,
  getNextId,
  DATA_DIR
};

