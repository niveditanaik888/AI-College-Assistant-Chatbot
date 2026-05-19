// ============================================
// Dummy Data for AI Smart Campus Assistant
// ============================================

const timetableData = {
  Monday: [
    { time: '09:00 - 10:00', subject: 'Data Structures & Algorithms', faculty: 'Dr. Priya Sharma', room: 'CS-101', type: 'Lecture' },
    { time: '10:00 - 11:00', subject: 'Database Management Systems', faculty: 'Prof. Rajesh Kumar', room: 'CS-102', type: 'Lecture' },
    { time: '11:15 - 12:15', subject: 'Computer Networks', faculty: 'Dr. Anita Patel', room: 'CS-201', type: 'Lecture' },
    { time: '12:15 - 01:15', subject: 'Software Engineering', faculty: 'Prof. Suresh Mehta', room: 'CS-301', type: 'Lecture' },
    { time: '02:00 - 04:00', subject: 'DSA Lab', faculty: 'Dr. Priya Sharma', room: 'Lab-1', type: 'Lab' }
  ],
  Tuesday: [
    { time: '09:00 - 10:00', subject: 'Machine Learning', faculty: 'Dr. Vikram Singh', room: 'CS-401', type: 'Lecture' },
    { time: '10:00 - 11:00', subject: 'Web Technologies', faculty: 'Prof. Neha Gupta', room: 'CS-102', type: 'Lecture' },
    { time: '11:15 - 12:15', subject: 'Operating Systems', faculty: 'Dr. Amit Joshi', room: 'CS-201', type: 'Lecture' },
    { time: '02:00 - 04:00', subject: 'DBMS Lab', faculty: 'Prof. Rajesh Kumar', room: 'Lab-2', type: 'Lab' }
  ],
  Wednesday: [
    { time: '09:00 - 10:00', subject: 'Data Structures & Algorithms', faculty: 'Dr. Priya Sharma', room: 'CS-101', type: 'Lecture' },
    { time: '10:00 - 11:00', subject: 'Computer Networks', faculty: 'Dr. Anita Patel', room: 'CS-201', type: 'Lecture' },
    { time: '11:15 - 12:15', subject: 'Machine Learning', faculty: 'Dr. Vikram Singh', room: 'CS-401', type: 'Lecture' },
    { time: '02:00 - 04:00', subject: 'Networks Lab', faculty: 'Dr. Anita Patel', room: 'Lab-3', type: 'Lab' }
  ],
  Thursday: [
    { time: '09:00 - 10:00', subject: 'Database Management Systems', faculty: 'Prof. Rajesh Kumar', room: 'CS-102', type: 'Lecture' },
    { time: '10:00 - 11:00', subject: 'Software Engineering', faculty: 'Prof. Suresh Mehta', room: 'CS-301', type: 'Lecture' },
    { time: '11:15 - 12:15', subject: 'Web Technologies', faculty: 'Prof. Neha Gupta', room: 'CS-102', type: 'Lecture' },
    { time: '02:00 - 04:00', subject: 'ML Lab', faculty: 'Dr. Vikram Singh', room: 'Lab-4', type: 'Lab' }
  ],
  Friday: [
    { time: '09:00 - 10:00', subject: 'Operating Systems', faculty: 'Dr. Amit Joshi', room: 'CS-201', type: 'Lecture' },
    { time: '10:00 - 11:00', subject: 'Data Structures & Algorithms', faculty: 'Dr. Priya Sharma', room: 'CS-101', type: 'Lecture' },
    { time: '11:15 - 12:15', subject: 'Computer Networks', faculty: 'Dr. Anita Patel', room: 'CS-201', type: 'Lecture' },
    { time: '02:00 - 03:00', subject: 'Seminar / Guest Lecture', faculty: 'HOD', room: 'Seminar Hall', type: 'Seminar' }
  ],
  Saturday: [
    { time: '09:00 - 11:00', subject: 'Project Work', faculty: 'Prof. Suresh Mehta', room: 'Project Lab', type: 'Project' },
    { time: '11:00 - 12:00', subject: 'Technical Communication', faculty: 'Prof. Kavita Rao', room: 'CS-101', type: 'Lecture' }
  ]
};

const examsData = [
  { id: 1, subject: 'Data Structures & Algorithms', date: '2024-12-20', time: '10:00 AM', room: 'Exam Hall A', type: 'Internal', syllabus: ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Sorting'], marks: 30 },
  { id: 2, subject: 'Database Management Systems', date: '2024-12-22', time: '02:00 PM', room: 'Exam Hall B', type: 'Internal', syllabus: ['ER Diagrams', 'SQL', 'Normalization', 'Transactions'], marks: 30 },
  { id: 3, subject: 'Machine Learning', date: '2024-12-24', time: '10:00 AM', room: 'Exam Hall A', type: 'Internal', syllabus: ['Regression', 'Classification', 'Clustering', 'Neural Networks'], marks: 30 },
  { id: 4, subject: 'Computer Networks', date: '2025-01-10', time: '10:00 AM', room: 'Exam Hall C', type: 'External', syllabus: ['OSI Model', 'TCP/IP', 'Routing', 'Security'], marks: 70 },
  { id: 5, subject: 'Software Engineering', date: '2025-01-12', time: '02:00 PM', room: 'Exam Hall B', type: 'External', syllabus: ['SDLC', 'Agile', 'Testing', 'Design Patterns'], marks: 70 },
  { id: 6, subject: 'Operating Systems', date: '2025-01-15', time: '10:00 AM', room: 'Exam Hall A', type: 'External', syllabus: ['Process Management', 'Memory Management', 'File Systems', 'Deadlocks'], marks: 70 }
];

const facultyData = [
  { id: 1, name: 'Dr. Priya Sharma', designation: 'Associate Professor', department: 'Computer Engineering', subjects: ['Data Structures & Algorithms', 'Advanced Algorithms'], email: 'priya.sharma@college.edu', phone: '+91-9876543210', cabin: 'CS Block, Room 201', experience: '12 years', qualification: 'Ph.D. Computer Science, IIT Bombay', specialization: 'Algorithms & Data Structures', available: 'Mon-Fri, 11:00-12:00' },
  { id: 2, name: 'Prof. Rajesh Kumar', designation: 'Assistant Professor', department: 'Computer Engineering', subjects: ['Database Management Systems', 'Big Data Analytics'], email: 'rajesh.kumar@college.edu', phone: '+91-9876543211', cabin: 'CS Block, Room 202', experience: '8 years', qualification: 'M.Tech, NIT Pune', specialization: 'Database Systems', available: 'Mon-Fri, 02:00-03:00' },
  { id: 3, name: 'Dr. Anita Patel', designation: 'Professor', department: 'Computer Engineering', subjects: ['Computer Networks', 'Network Security'], email: 'anita.patel@college.edu', phone: '+91-9876543212', cabin: 'CS Block, Room 203', experience: '15 years', qualification: 'Ph.D. Networking, IIT Delhi', specialization: 'Computer Networks & Security', available: 'Mon-Wed-Fri, 10:00-11:00' },
  { id: 4, name: 'Dr. Vikram Singh', designation: 'Associate Professor', department: 'Computer Engineering', subjects: ['Machine Learning', 'Artificial Intelligence', 'Deep Learning'], email: 'vikram.singh@college.edu', phone: '+91-9876543213', cabin: 'CS Block, Room 204', experience: '10 years', qualification: 'Ph.D. AI/ML, IISc Bangalore', specialization: 'Machine Learning & AI', available: 'Tue-Thu, 11:00-12:00' },
  { id: 5, name: 'Prof. Neha Gupta', designation: 'Assistant Professor', department: 'Computer Engineering', subjects: ['Web Technologies', 'Full Stack Development'], email: 'neha.gupta@college.edu', phone: '+91-9876543214', cabin: 'CS Block, Room 205', experience: '6 years', qualification: 'M.Tech, VJTI Mumbai', specialization: 'Web Development', available: 'Mon-Fri, 03:00-04:00' },
  { id: 6, name: 'Dr. Amit Joshi', designation: 'Associate Professor', department: 'Computer Engineering', subjects: ['Operating Systems', 'System Programming'], email: 'amit.joshi@college.edu', phone: '+91-9876543215', cabin: 'CS Block, Room 206', experience: '11 years', qualification: 'Ph.D. Systems, IIT Kharagpur', specialization: 'Operating Systems', available: 'Tue-Thu-Fri, 09:00-10:00' },
  { id: 7, name: 'Prof. Suresh Mehta', designation: 'Professor & HOD', department: 'Computer Engineering', subjects: ['Software Engineering', 'Project Management'], email: 'suresh.mehta@college.edu', phone: '+91-9876543216', cabin: 'CS Block, HOD Office', experience: '20 years', qualification: 'Ph.D. Software Engineering', specialization: 'Software Engineering & Management', available: 'By Appointment' }
];

const notesData = [
  { id: 1, subject: 'Data Structures & Algorithms', title: 'Unit 1 - Arrays and Linked Lists', semester: 6, type: 'PDF', size: '2.4 MB', uploadedBy: 'Dr. Priya Sharma', date: '2024-11-01', downloads: 245, tags: ['arrays', 'linked-list', 'basics'] },
  { id: 2, subject: 'Data Structures & Algorithms', title: 'Unit 2 - Trees and Graphs', semester: 6, type: 'PDF', size: '3.1 MB', uploadedBy: 'Dr. Priya Sharma', date: '2024-11-10', downloads: 198, tags: ['trees', 'graphs', 'bfs', 'dfs'] },
  { id: 3, subject: 'Database Management Systems', title: 'Complete DBMS Notes', semester: 6, type: 'PDF', size: '5.2 MB', uploadedBy: 'Prof. Rajesh Kumar', date: '2024-10-15', downloads: 312, tags: ['sql', 'normalization', 'er-diagram'] },
  { id: 4, subject: 'Machine Learning', title: 'ML Algorithms Cheat Sheet', semester: 6, type: 'PDF', size: '1.8 MB', uploadedBy: 'Dr. Vikram Singh', date: '2024-11-05', downloads: 421, tags: ['regression', 'classification', 'neural-networks'] },
  { id: 5, subject: 'Computer Networks', title: 'OSI Model & TCP/IP', semester: 6, type: 'PDF', size: '2.9 MB', uploadedBy: 'Dr. Anita Patel', date: '2024-10-20', downloads: 187, tags: ['osi', 'tcp-ip', 'protocols'] },
  { id: 6, subject: 'Web Technologies', title: 'React.js Complete Guide', semester: 6, type: 'PDF', size: '4.5 MB', uploadedBy: 'Prof. Neha Gupta', date: '2024-11-12', downloads: 356, tags: ['react', 'javascript', 'frontend'] },
  { id: 7, subject: 'Operating Systems', title: 'Process & Memory Management', semester: 6, type: 'PDF', size: '3.7 MB', uploadedBy: 'Dr. Amit Joshi', date: '2024-10-25', downloads: 223, tags: ['process', 'memory', 'scheduling'] },
  { id: 8, subject: 'Software Engineering', title: 'SDLC & Agile Methodology', semester: 5, type: 'PDF', size: '2.2 MB', uploadedBy: 'Prof. Suresh Mehta', date: '2024-09-15', downloads: 178, tags: ['sdlc', 'agile', 'scrum'] }
];

const attendanceData = {
  overall: 78,
  subjects: [
    { subject: 'Data Structures & Algorithms', attended: 38, total: 45, percentage: 84, status: 'Safe' },
    { subject: 'Database Management Systems', attended: 32, total: 42, percentage: 76, status: 'Safe' },
    { subject: 'Machine Learning', attended: 28, total: 40, percentage: 70, status: 'Warning' },
    { subject: 'Computer Networks', attended: 35, total: 44, percentage: 80, status: 'Safe' },
    { subject: 'Web Technologies', attended: 22, total: 38, percentage: 58, status: 'Danger' },
    { subject: 'Operating Systems', attended: 30, total: 41, percentage: 73, status: 'Warning' },
    { subject: 'Software Engineering', attended: 36, total: 43, percentage: 84, status: 'Safe' }
  ]
};

const navigationData = {
  buildings: [
    { id: 1, name: 'CS Block', lat: 18.5204, lng: 73.8567, description: 'Computer Science Department', floors: 3, rooms: ['CS-101', 'CS-102', 'CS-201', 'CS-301', 'CS-401', 'Lab-1', 'Lab-2'] },
    { id: 2, name: 'Main Building', lat: 18.5210, lng: 73.8570, description: 'Administrative & General Classrooms', floors: 4, rooms: ['MB-101', 'MB-201', 'Seminar Hall', 'HOD Office'] },
    { id: 3, name: 'Library', lat: 18.5198, lng: 73.8560, description: 'Central Library & Digital Resources', floors: 2, rooms: ['Reading Hall', 'Digital Lab', 'Reference Section'] },
    { id: 4, name: 'Canteen', lat: 18.5215, lng: 73.8555, description: 'Food Court & Cafeteria', floors: 1, rooms: ['Dining Area', 'Snack Counter'] },
    { id: 5, name: 'Sports Complex', lat: 18.5190, lng: 73.8575, description: 'Indoor & Outdoor Sports Facilities', floors: 1, rooms: ['Gym', 'Indoor Court', 'Swimming Pool'] },
    { id: 6, name: 'Hostel Block A', lat: 18.5220, lng: 73.8580, description: 'Boys Hostel', floors: 5, rooms: [] },
    { id: 7, name: 'Hostel Block B', lat: 18.5185, lng: 73.8550, description: 'Girls Hostel', floors: 5, rooms: [] }
  ]
};

const chatbotResponses = {
  greetings: [
    "Hello! I'm your AI Campus Assistant. How can I help you today? 🎓",
    "Hi there! Ready to help you navigate campus life. What do you need? 🤖",
    "Hey! I'm here to assist with timetables, exams, notes, and more. Ask away! 💡"
  ],
  timetable: [
    "Your next class is **Data Structures & Algorithms** at 10:00 AM in CS-101 with Dr. Priya Sharma. 📚",
    "Today's schedule: DSA (9-10), DBMS (10-11), Networks (11:15-12:15), SE (12:15-1:15), DSA Lab (2-4). 📅"
  ],
  exams: [
    "Your next exam is **DSA Internal** on December 20th at 10:00 AM in Exam Hall A. Start revising Arrays and Trees! 📝",
    "You have 3 upcoming exams this month. DBMS on Dec 22, ML on Dec 24. Don't forget to prepare! ⏰"
  ],
  attendance: [
    "Your overall attendance is **78%**. Web Technologies is at 58% - you need to attend more classes! ⚠️",
    "Warning: Your ML attendance is 70%. You need 75% minimum. Attend the next 4 classes to be safe. 📊"
  ],
  notes: [
    "I found notes for your subjects. The most downloaded is **ML Algorithms Cheat Sheet** with 421 downloads! 📖",
    "DSA notes by Dr. Priya Sharma are available. Unit 1 covers Arrays and Linked Lists. 📄"
  ],
  faculty: [
    "Dr. Priya Sharma (DSA) is available Mon-Fri 11:00-12:00 in CS Block Room 201. 👩‍🏫",
    "Dr. Vikram Singh (ML) is available Tue-Thu 11:00-12:00 in CS Block Room 204. 🧑‍🏫"
  ],
  navigation: [
    "CS Block is straight ahead from the main gate. Take the first right after the library. 🗺️",
    "The canteen is near the sports complex, about 200m from CS Block. 🍽️"
  ],
  study: [
    "For DSA exam prep, focus on: Trees (30%), Graphs (25%), Sorting (20%), Arrays (15%), Others (10%). 📊",
    "Recommended study plan: 2 hours DSA, 1.5 hours DBMS, 1 hour ML daily for the next week. 📅"
  ],
  default: [
    "I can help you with timetables, exams, notes, attendance, faculty info, and campus navigation. What would you like to know? 🤖",
    "That's an interesting question! Let me help you find the right information. Could you be more specific? 💭",
    "I'm your AI campus assistant. I can answer questions about classes, exams, faculty, and more! 🎓"
  ]
};

module.exports = { timetableData, examsData, facultyData, notesData, attendanceData, navigationData, chatbotResponses };
