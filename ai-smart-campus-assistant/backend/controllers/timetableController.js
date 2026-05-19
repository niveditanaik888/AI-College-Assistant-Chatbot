const { timetableData } = require('../data/dummyData');

// @desc    Get full weekly timetable
// @route   GET /api/timetable
const getTimetable = async (req, res) => {
  try {
    res.json({ success: true, data: timetableData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get today's timetable
// @route   GET /api/timetable/today
const getTodayTimetable = async (req, res) => {
  try {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];
    const todaySchedule = timetableData[today] || [];

    res.json({
      success: true,
      day: today,
      data: todaySchedule
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get timetable for specific day
// @route   GET /api/timetable/:day
const getDayTimetable = async (req, res) => {
  try {
    const { day } = req.params;
    const daySchedule = timetableData[day];

    if (!daySchedule) {
      return res.status(404).json({ success: false, message: 'No schedule found for this day' });
    }

    res.json({ success: true, day, data: daySchedule });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getTimetable, getTodayTimetable, getDayTimetable };
