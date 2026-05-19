const { navigationData } = require('../data/dummyData');

// @desc    Get all campus buildings
// @route   GET /api/navigation/buildings
const getBuildings = async (req, res) => {
  try {
    res.json({ success: true, data: navigationData.buildings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Find route between two locations
// @route   POST /api/navigation/route
const findRoute = async (req, res) => {
  try {
    const { from, to } = req.body;
    const fromBuilding = navigationData.buildings.find(b => b.name.toLowerCase().includes(from.toLowerCase()));
    const toBuilding = navigationData.buildings.find(b => b.name.toLowerCase().includes(to.toLowerCase()));

    if (!fromBuilding || !toBuilding) {
      return res.status(404).json({ success: false, message: 'Location not found' });
    }

    // Calculate simple distance
    const R = 6371000;
    const dLat = (toBuilding.lat - fromBuilding.lat) * Math.PI / 180;
    const dLng = (toBuilding.lng - fromBuilding.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 + Math.cos(fromBuilding.lat * Math.PI/180) * Math.cos(toBuilding.lat * Math.PI/180) * Math.sin(dLng/2)**2;
    const distance = Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
    const walkTime = Math.ceil(distance / 80); // ~80m per minute walking

    res.json({
      success: true,
      data: {
        from: fromBuilding,
        to: toBuilding,
        distance: `${distance}m`,
        estimatedTime: `${walkTime} min walk`,
        instructions: [
          `Start at ${fromBuilding.name}`,
          `Head towards the main pathway`,
          `Walk approximately ${distance} meters`,
          `Arrive at ${toBuilding.name}`
        ]
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getBuildings, findRoute };
