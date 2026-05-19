const { facultyData } = require('../data/dummyData');

// @desc    Get all faculty
// @route   GET /api/faculty
const getFaculty = async (req, res) => {
  try {
    const { department, subject, search } = req.query;
    let filtered = [...facultyData];

    if (department) filtered = filtered.filter(f => f.department.toLowerCase().includes(department.toLowerCase()));
    if (subject) filtered = filtered.filter(f => f.subjects.some(s => s.toLowerCase().includes(subject.toLowerCase())));
    if (search) filtered = filtered.filter(f =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.subjects.some(s => s.toLowerCase().includes(search.toLowerCase()))
    );

    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get faculty by ID
// @route   GET /api/faculty/:id
const getFacultyById = async (req, res) => {
  try {
    const faculty = facultyData.find(f => f.id === parseInt(req.params.id));
    if (!faculty) return res.status(404).json({ success: false, message: 'Faculty not found' });
    res.json({ success: true, data: faculty });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getFaculty, getFacultyById };
