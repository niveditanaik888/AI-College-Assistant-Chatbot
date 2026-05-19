const express = require('express');
const router = express.Router();
const { sendMessage, getSuggestions } = require('../controllers/chatbotController');
const { protect } = require('../middleware/auth');

router.post('/message', protect, sendMessage);
router.get('/suggestions', protect, getSuggestions);

module.exports = router;
