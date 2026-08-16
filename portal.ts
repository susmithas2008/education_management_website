export type Role = 'student' | 'teacher' | 'admin'
export type Course = { id: string; title: string; code: string; teacher: string; category: string; level: string; students: number; rating: number; image: string; schedule: string; description: string; modules: string[]; color: string }
export type Assignment = { id: string; title: string; course: string; due: string; status: 'Pending' | 'Submitted' | 'Graded'; score?: number; description: string }
export type Student = { id: string; name: string; email: string; roll: string; className: string; attendance: number; status: 'Active' | 'At risk'; grade: string }
export type Teacher = { id: string; name: string; email: string; department: string; courses: number; status: 'Active' | 'On leave' }
export type Exam = { id: string; title: string; course: string; date: string; time: string; room: string; score?: number; max: number; status: 'Upcoming' | 'Published' }

export const courses: Course[] = [
  { id: 'data-science', title: 'Foundations of Data Science', code: 'DS-101', teacher: 'Dr. Maya Chen', category: 'Technology', level: 'Intermediate', students: 184, rating: 4.9, image: 'https://picsum.photos/seed/campus-data-science/960/640', schedule: 'Mon & Wed · 10:00–11:30 AM', description: 'Build fluency in data exploration, visualization, and practical statistical reasoning.', modules: ['Data literacy & ethics', 'Python for analysis', 'Visual storytelling', 'Applied capstone'], color: 'bg-violet-100 text-violet-800' },
  { id: 'business-strategy', title: 'Business Strategy & Leadership', code: 'BUS-204', teacher: 'Prof. James Walker', category: 'Business', level: 'Advanced', students: 126, rating: 4.8, image: 'https://picsum.photos/seed/campus-business-strategy/960/640', schedule: 'Tue & Thu · 1:00–2:30 PM', description: 'Practice the decision-making tools leaders use to build resilient, customer-centered organizations.', modules: ['Competitive analysis', 'Strategic choices', 'Leadership communication', 'Growth planning'], color: 'bg-amber-100 text-amber-800' },
  { id: 'organic-chemistry', title: 'Organic Chemistry I', code: 'CHEM-210', teacher: 'Dr. Eliza Brooks', category: 'Science', level: 'Intermediate', students: 98, rating: 4.7, image: 'https://picsum.photos/seed/campus-organic-chemistry/960/640', schedule: 'Mon & Fri · 2:00–3:30 PM', description: 'Understand molecular structure, reactivity, and laboratory practice through inquiry-led learning.', modules: ['Bonding & structure', 'Reaction mechanisms', 'Stereochemistry', 'Lab safety'], color: 'bg-rose-100 text-rose-800' },
  { id: 'human-centered-design', title: 'Human-Centered Design', code: 'DES-118', teacher: 'Avery Patel', category: 'Design', level: 'Beginner', students: 142, rating: 4.9, image: 'https://picsum.photos/seed/campus-human-design/960/640', schedule: 'Wed & Fri · 9:00–10:30 AM', description: 'Use research, prototyping, and critique to create digital experiences people value.', modules: ['Design research', 'Information architecture', 'Rapid prototyping', 'Portfolio review'], color: 'bg-sky-100 text-sky-800' },
  { id: 'world-literature', title: 'World Literature & Culture', code: 'LIT-130', teacher: 'Prof. Nora Reyes', category: 'Humanities', level: 'Beginner', students: 116, rating: 4.6, image: 'https://picsum.photos/seed/campus-world-literature/960/640', schedule: 'Tue & Thu · 11:00 AM–12:30 PM', description: 'Read and discuss influential works in global context while strengthening critical writing.', modules: ['Close reading', 'Global traditions', 'Comparative essay', 'Seminar discussion'], color: 'bg-emerald-100 text-emerald-800' },
  { id: 'digital-marketing', title: 'Digital Marketing Studio', code: 'MKT-165', teacher: 'Sofia Bennett', category: 'Business', level: 'Intermediate', students: 153, rating: 4.8, image: 'https://picsum.photos/seed/campus-digital-marketing/960/640', schedule: 'Sat · 10:00 AM–1:00 PM', description: 'Plan, test, and measure campaigns across the modern marketing funnel.', modules: ['Audience research', 'Campaign planning', 'Content systems', 'Analytics review'], color: 'bg-orange-100 text-orange-800' },
]

export const sampleAssignments: Assignment[] = [
  { id: 'a1', title: 'Exploratory data brief', course: 'Foundations of Data Science', due: '2026-08-22', status: 'Pending', description: 'Use a public dataset to identify two meaningful patterns and explain their implications.' },
  { id: 'a2', title: 'Reaction mechanisms worksheet', course: 'Organic Chemistry I', due: '2026-08-19', status: 'Submitted', description: 'Map the reaction mechanism for five multi-step organic synthesis problems.' },
  { id: 'a3', title: 'Audience research canvas', course: 'Digital Marketing Studio', due: '2026-08-12', status: 'Graded', score: 92, description: 'Develop a concise evidence-backed audience profile for your campaign concept.' },
]

export const sampleStudents: Student[] = [
  { id: 's1', name: 'Olivia Martin', email: 'olivia.martin@example.edu', roll: 'ST-1042', className: 'DS-101', attendance: 94, status: 'Active', grade: 'A-' },
  { id: 's2', name: 'Ethan Clark', email: 'ethan.clark@example.edu', roll: 'ST-1048', className: 'CHEM-210', attendance: 78, status: 'At risk', grade: 'C+' },
  { id: 's3', name: 'Sophia Taylor', email: 'sophia.taylor@example.edu', roll: 'ST-1057', className: 'BUS-204', attendance: 91, status: 'Active', grade: 'A' },
  { id: 's4', name: 'Noah Williams', email: 'noah.williams@example.edu', roll: 'ST-1061', className: 'DES-118', attendance: 86, status: 'Active', grade: 'B+' },
]

export const sampleTeachers: Teacher[] = [
  { id: 't1', name: 'Dr. Maya Chen', email: 'maya.chen@example.edu', department: 'Data & Computing', courses: 2, status: 'Active' },
  { id: 't2', name: 'Prof. James Walker', email: 'james.walker@example.edu', department: 'Business', courses: 2, status: 'Active' },
  { id: 't3', name: 'Dr. Eliza Brooks', email: 'eliza.brooks@example.edu', department: 'Science', courses: 1, status: 'On leave' },
]

export const sampleExams: Exam[] = [
  { id: 'e1', title: 'Data Foundations Midterm', course: 'Foundations of Data Science', date: '2026-08-27', time: '10:00 AM', room: 'Innovation Hall 204', max: 100, status: 'Upcoming' },
  { id: 'e2', title: 'Organic Chemistry Lab Practical', course: 'Organic Chemistry I', date: '2026-08-25', time: '2:00 PM', room: 'Science Lab 6', max: 100, status: 'Upcoming' },
  { id: 'e3', title: 'Digital Marketing Studio Review', course: 'Digital Marketing Studio', date: '2026-08-10', time: '11:00 AM', room: 'Creative Hub 12', max: 100, score: 88, status: 'Published' },
]
