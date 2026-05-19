const express = require('express');
const router = express.Router();
const { getExams, getUpcomingExams } = require('../controllers/examsController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getExams);
router.get('/upcoming', protect, getUpcomingExams);

module.exports = router;
