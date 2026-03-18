const express = require('express');
const multer = require('multer');
const path = require('path');
const { DATA_DIR } = require('../utils/fileHandler');
const fs = require('fs');
const {
  createPost,
  getAllPosts,
  getPostById,
  acceptPost,
  addUpdate,
  updateStatus
} = require('../controllers/posts.controller');

const router = express.Router();

// Configure multer for file uploads
const uploadsDir = path.join(__dirname, '../../frontend/public/uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'post-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Routes
// Support both JSON and multipart/form-data for POST /posts
// If Content-Type is application/json, multer won't process file, which is fine since photo is optional
router.post('/', upload.single('photo'), createPost);
router.get('/', getAllPosts);
router.get('/:id', getPostById);
router.post('/:id/accept', acceptPost);
router.post('/:id/updates', addUpdate);
router.patch('/:id/status', updateStatus);

module.exports = router;

