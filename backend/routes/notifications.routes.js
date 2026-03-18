const express = require('express');
const { getUserNotifications } = require('../controllers/notifications.controller');

const router = express.Router();

router.get('/:userId', getUserNotifications);

module.exports = router;

