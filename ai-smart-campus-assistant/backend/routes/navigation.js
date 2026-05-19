const express = require('express');
const router = express.Router();
const { getBuildings, findRoute } = require('../controllers/navigationController');
const { protect } = require('../middleware/auth');

router.get('/buildings', protect, getBuildings);
router.post('/route', protect, findRoute);

module.exports = router;
