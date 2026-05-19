const express = require('express');
const router = express.Router();
const { getFaculty, getFacultyById } = require('../controllers/facultyController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getFaculty);
router.get('/:id', protect, getFacultyById);

module.exports = router;
