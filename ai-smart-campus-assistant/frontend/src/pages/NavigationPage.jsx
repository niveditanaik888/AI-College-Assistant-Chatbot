import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { RiMapPinLine, RiNavigationLine, RiSearchLine, RiBuildingLine, RiArrowRightLine } from 'react-icons/ri'
import { toast } from 'react-toastify'

const buildings = [
  { id: 1, name: 'CS Block', description: 'Computer Science Department', floors: 3, color: 'from-indigo-500 to-purple-500', icon: '🏫', rooms: ['CS-101', 'CS-102', 'CS-201', 'Lab-1', 'Lab-2'] },
  { id: 2, name: 'Main Building', description: 'Administrative & General Classrooms', floors: 4, color: 'from-blue-500 to-cyan-500', icon: '🏛️', rooms: ['MB-101', 'Seminar Hall', 'HOD Office'] },
  { id: 3, name: 'Library', description: 'Central Library & Digital Resources', floors: 2, color: 'from-green-500 to-emerald-500', icon: '📚', rooms: ['Reading Hall', 'Digital Lab'] },
  { id: 4, name: 'Canteen', description: 'Food Court & Cafeteria', floors: 1, color: 'from-orange-500 to-red-500', icon: '🍽️', rooms: ['Dining Area', 'Snack Counter'] },
  { id: 5, name: 'Sports Complex', description: 'Indoor & Outdoor Sports Facilities', floors: 1, color: 'from-pink-500 to-rose-500', icon: '⚽', rooms: ['Gym', 'Indoor Court'] },
  { id: 6, name: 'Hostel Block A', description: 'Boys Hostel', floors: 5, color: 'from-teal-500 to-cyan-500', icon: '🏠', rooms: ['Common Room', 'Study Hall'] },
  { id: 7, name: 'Hostel Block B', description: 'Girls Hostel', floors: 5, color: 'from-purple-500 to-pink-500', icon: '🏠', rooms: ['Common Room', 'Study Hall'] },
]

const routes = {
  'CS Block': { 'Library': '3 min walk (200m) → Turn left at main gate', 'Canteen': '5 min walk (350m) → Straight ahead past library', 'Main Building': '2 min walk (120m) → Right from CS Block entrance' },
  'Library': { 'CS Block': '3 min walk (200m) → Turn right at main path', 'Canteen': '4 min walk (280m) → Follow the main road', 'Main Building': '2 min walk (150m) → Left from library exit' },
  'Canteen': { 'CS Block': '5 min walk (350m) → Past library, turn right', 'Library': '4 min walk (280m) → Follow main road back', 'Main Building': '3 min walk (200m) → Straight ahead' },
}

const NavigationPage = () => {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [routeResult, setRouteResult] = useState(null)
  const [selectedBuilding, setSelectedBuilding] = useState(null)

  const findRoute = () => {
    if (!from || !to) { toast.error('Please select both From and To locations'); return }
    if (from === to) { toast.error('From and To cannot be the same location'); return }

    const route = routes[from]?.[to] || routes[to]?.[from]
    if (route) {
      setRouteResult({ from, to, directions: route, time: route.split(' ')[0] + ' ' + route.split(' ')[1] })
      toast.success('Route found! 🗺️')
    } else {
      setRouteResult({ from, to, directions: `Walk from ${from} to ${to} via the main campus road. Follow the signboards.`, time: '~5 min' })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Campus Navigation</h2>
        <p className="text-slate-400 text-sm">Find your way around campus with smart navigation</p>
      </div>

      {/* Route Finder */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <RiNavigationLine className="text-indigo-400" /> Route Finder
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-slate-400 text-sm mb-2 block">From</label>
            <select value={from} onChange={e => setFrom(e.target.value)} className="input-dark">
              <option value="">Select location</option>
              {buildings.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-slate-400 text-sm mb-2 block">To</label>
            <select value={to} onChange={e => setTo(e.target.value)} className="input-dark">
              <option value="">Select destination</option>
              {buildings.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={findRoute} className="btn-primary w-full flex items-center justify-center gap-2">
              <RiNavigationLine size={18} /> Find Route
            </button>
          </div>
        </div>

        {/* Route Result */}
        {routeResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30"
          >
            <div className="flex items-center gap-2 mb-3">
              <RiMapPinLine className="text-indigo-400" size={18} />
              <span className="text-white font-medium">{routeResult.from}</span>
              <RiArrowRightLine className="text-slate-400" size={16} />
              <span className="text-white font-medium">{routeResult.to}</span>
              <span className="ml-auto text-indigo-400 text-sm font-medium">{routeResult.time}</span>
            </div>
            <p className="text-slate-300 text-sm">{routeResult.directions}</p>
          </motion.div>
        )}
      </div>

      {/* Campus Map Placeholder */}
      <div className="glass rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-white font-semibold">Campus Map</h3>
          <span className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded-lg">Interactive Map</span>
        </div>
        <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 h-80 flex items-center justify-center overflow-hidden">
          {/* Simulated campus map */}
          <div className="absolute inset-0 p-6">
            {/* Roads */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-600/50"></div>
            <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-600/50"></div>

            {/* Buildings on map */}
            {[
              { name: 'CS Block', x: '30%', y: '35%', color: 'bg-indigo-500' },
              { name: 'Main Bldg', x: '55%', y: '30%', color: 'bg-blue-500' },
              { name: 'Library', x: '25%', y: '60%', color: 'bg-green-500' },
              { name: 'Canteen', x: '60%', y: '60%', color: 'bg-orange-500' },
              { name: 'Sports', x: '75%', y: '45%', color: 'bg-pink-500' },
              { name: 'Hostel A', x: '15%', y: '75%', color: 'bg-teal-500' },
              { name: 'Hostel B', x: '80%', y: '70%', color: 'bg-purple-500' },
            ].map((b, i) => (
              <div key={i} className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{ left: b.x, top: b.y }}>
                <div className={`w-4 h-4 ${b.color} rounded-sm animate-pulse`}></div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-black/80 text-white text-xs px-2 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {b.name}
                </div>
              </div>
            ))}

            {/* You are here */}
            <div className="absolute transform -translate-x-1/2 -translate-y-1/2" style={{ left: '30%', top: '35%' }}>
              <div className="w-6 h-6 bg-white rounded-full border-2 border-indigo-500 flex items-center justify-center">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="text-center z-10">
            <RiMapPinLine size={48} className="text-indigo-400/30 mx-auto mb-2" />
            <p className="text-slate-500 text-sm">Hover over buildings to see names</p>
            <p className="text-slate-600 text-xs mt-1">Full interactive map with Leaflet.js</p>
          </div>
        </div>
      </div>

      {/* Buildings Grid */}
      <div>
        <h3 className="text-white font-semibold mb-4">Campus Buildings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {buildings.map((building, i) => (
            <motion.div
              key={building.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-5 border border-white/10 card-hover cursor-pointer"
              onClick={() => setSelectedBuilding(selectedBuilding?.id === building.id ? null : building)}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${building.color} flex items-center justify-center text-2xl`}>
                  {building.icon}
                </div>
                <div>
                  <h4 className="text-white font-semibold">{building.name}</h4>
                  <p className="text-slate-400 text-xs">{building.floors} Floor{building.floors > 1 ? 's' : ''}</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm">{building.description}</p>

              {selectedBuilding?.id === building.id && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 pt-3 border-t border-white/10">
                  <p className="text-slate-500 text-xs mb-2">Rooms/Areas:</p>
                  <div className="flex flex-wrap gap-1">
                    {building.rooms.map(room => (
                      <span key={room} className="text-xs px-2 py-0.5 rounded-lg bg-white/5 text-slate-300 border border-white/10">{room}</span>
                    ))}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setFrom(building.name); toast.info(`${building.name} set as starting point`) }}
                    className="mt-3 w-full text-xs py-2 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/30 transition-colors"
                  >
                    Set as Starting Point
                  </button>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default NavigationPage
