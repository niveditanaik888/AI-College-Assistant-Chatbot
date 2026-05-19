const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getNotes, getNoteById, uploadNote, getNoteSummary } = require('../controllers/notesController');
const { protect } = require('../middleware/auth');

// Multer config for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.ppt', '.pptx'];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) cb(null, true);
    else cb(new Error('Only PDF, DOC, DOCX, PPT files are allowed'));
  }
});

router.get('/', protect, getNotes);
router.get('/:id', protect, getNoteById);
router.get('/:id/summary', protect, getNoteSummary);
router.post('/upload', protect, upload.single('file'), uploadNote);

module.exports = router;
