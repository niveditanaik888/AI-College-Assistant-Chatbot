const express = require('express');
const router = express.Router();
const { getAttendance, predictAttendance } = require('../controllers/attendanceController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getAttendance);
router.get('/predict', protect, predictAttendance);

module.exports = router;
