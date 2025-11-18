// Mock teacher data
export const initialTeachers = [
  {
    id: '1',
    name: 'Sahil Uniyal',
    subject: 'Mathematics',
    experience: 8,
    location: 'Shimla, Himanchal Pradesh',
    email: 'sahiluniyal@example.com',
    phone: '+91 7505671807',
    bio: 'Passionate mathematics teacher with expertise in algebra, calculus, and statistics. I believe in making complex concepts simple and engaging for students.',
    education: 'PhD in Mathematics, MIT',
    hourlyRate: 75,
    availability: 'Monday-Friday, 3PM-8PM',
    rating: 5.0,
    reviewCount: 124
  },
  {
    id: '2',
    name: 'Michael Chen',
    subject: 'Physics',
    experience: 12,
    location: 'San Francisco, CA',
    email: 'michael.chen@example.com',
    phone: '+1 (555) 234-5678',
    bio: 'Experienced physics tutor specializing in AP Physics, IB Physics, and university-level mechanics. Interactive teaching style with real-world applications.',
    education: 'MS in Physics, Stanford University',
    hourlyRate: 85,
    availability: 'Tuesday-Saturday, 2PM-9PM',
    rating: 4.8,
    reviewCount: 98
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    subject: 'English Literature',
    experience: 5,
    location: 'Austin, TX',
    email: 'emily.rodriguez@example.com',
    phone: '+1 (555) 345-6789',
    bio: 'Creative English literature tutor helping students excel in essay writing, literary analysis, and exam preparation. Supportive and encouraging approach.',
    education: 'MA in English Literature, University of Texas',
    hourlyRate: 60,
    availability: 'Monday-Thursday, 4PM-8PM',
    rating: 4.7,
    reviewCount: 67
  },
  {
    id: '4',
    name: 'David Kim',
    subject: 'Computer Science',
    experience: 10,
    location: 'Seattle, WA',
    email: 'david.kim@example.com',
    phone: '+1 (555) 456-7890',
    bio: 'Professional software engineer turned educator. Specializing in programming fundamentals, data structures, algorithms, and web development.',
    education: 'BS in Computer Science, University of Washington',
    hourlyRate: 90,
    availability: 'Weekends, 10AM-6PM',
    rating: 5.0,
    reviewCount: 145
  },
  {
    id: '5',
    name: 'Amanda White',
    subject: 'Chemistry',
    experience: 7,
    location: 'Boston, MA',
    email: 'amanda.white@example.com',
    phone: '+1 (555) 567-8901',
    bio: 'Chemistry tutor with a focus on organic chemistry, general chemistry, and biochemistry. Patient and detail-oriented teaching methodology.',
    education: 'PhD in Chemistry, Harvard University',
    hourlyRate: 80,
    availability: 'Monday-Friday, 5PM-9PM',
    rating: 4.9,
    reviewCount: 89
  },
  {
    id: '6',
    name: 'James Miller',
    subject: 'History',
    experience: 15,
    location: 'Chicago, IL',
    email: 'james.miller@example.com',
    phone: '+1 (555) 678-9012',
    bio: 'Veteran history teacher passionate about bringing historical events to life. Expertise in US History, World History, and AP History courses.',
    education: 'PhD in History, University of Chicago',
    hourlyRate: 70,
    availability: 'Monday-Sunday, 1PM-7PM',
    rating: 4.8,
    reviewCount: 156
  },
  {
    id: '7',
    name: 'Lisa Thompson',
    subject: 'Biology',
    experience: 6,
    location: 'Denver, CO',
    email: 'lisa.thompson@example.com',
    phone: '+1 (555) 789-0123',
    bio: 'Biology tutor specializing in cell biology, genetics, and ecology. Using interactive diagrams and experiments to enhance learning.',
    education: 'MS in Biology, University of Colorado',
    hourlyRate: 65,
    availability: 'Tuesday-Saturday, 3PM-8PM',
    rating: 4.6,
    reviewCount: 72
  },
  {
    id: '8',
    name: 'Robert Garcia',
    subject: 'Spanish',
    experience: 9,
    location: 'Miami, FL',
    email: 'robert.garcia@example.com',
    phone: '+1 (555) 890-1234',
    bio: 'Native Spanish speaker offering conversational Spanish, grammar, and cultural immersion. Tailored lessons for all proficiency levels.',
    education: 'BA in Spanish Literature, University of Miami',
    hourlyRate: 55,
    availability: 'Monday-Friday, 6PM-10PM',
    rating: 4.9,
    reviewCount: 103
  }
];

// Initialize localStorage with mock data if empty
export const initializeMockData = () => {
  const existingData = localStorage.getItem('teachers');
  if (!existingData) {
    localStorage.setItem('teachers', JSON.stringify(initialTeachers));
  }
};

// Get all teachers from localStorage
export const getTeachers = () => {
  const data = localStorage.getItem('teachers');
  return data ? JSON.parse(data) : [];
};

// Get a single teacher by ID
export const getTeacherById = (id) => {
  const teachers = getTeachers();
  return teachers.find(teacher => teacher.id === id);
};

// Add a new teacher
export const addTeacher = (teacher) => {
  const teachers = getTeachers();
  const newTeacher = {
    ...teacher,
    id: Date.now().toString(),
    rating: 0,
    reviewCount: 0
  };
  teachers.push(newTeacher);
  localStorage.setItem('teachers', JSON.stringify(teachers));
  return newTeacher;
};

// Update an existing teacher
export const updateTeacher = (id, updatedData) => {
  const teachers = getTeachers();
  const index = teachers.findIndex(teacher => teacher.id === id);
  if (index !== -1) {
    teachers[index] = { ...teachers[index], ...updatedData };
    localStorage.setItem('teachers', JSON.stringify(teachers));
    return teachers[index];
  }
  return null;
};

// Delete a teacher
export const deleteTeacher = (id) => {
  const teachers = getTeachers();
  const filteredTeachers = teachers.filter(teacher => teacher.id !== id);
  localStorage.setItem('teachers', JSON.stringify(filteredTeachers));
  return true;
};

// Get unique subjects for filter dropdown
export const getUniqueSubjects = () => {
  const teachers = getTeachers();
  const subjects = teachers.map(teacher => teacher.subject);
  return [...new Set(subjects)].sort();
};

// Get unique locations for filter dropdown
export const getUniqueLocations = () => {
  const teachers = getTeachers();
  const locations = teachers.map(teacher => teacher.location);
  return [...new Set(locations)].sort();
};
