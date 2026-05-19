const express = require('express');
const router = express.Router();
const { generateStudyPlan, getStudyTips } = require('../controllers/plannerController');
const { protect } = require('../middleware/auth');

router.post('/generate', protect, generateStudyPlan);
router.get('/tips', protect, getStudyTips);

module.exports = router;
