// ======================================================================
// EDIT THIS FILE to change the content of the portfolio.
//  - profile.email      -> shown on the site (mailto link)
//  - work[]             -> your projects. Add `live:` and/or `repo:` for buttons.
//      wide: true       -> card takes 2 columns
//  - experience[]       -> education / training / jobs
//  - stack[]            -> skills chips
// Messages from the contact form go to CONTACT_TO in the .env file.
// ======================================================================
export const profile = {
  name: 'Rohit Kumar',
  email: 'rohit.kumar.fsdev@gmail.com',
  github: 'https://github.com/Rohitfsdev786',
  githubUser: 'Rohitfsdev786',
  linkedin: 'https://www.linkedin.com/in/rohit-kumar-80818b451/',
  roles: ['Full Stack Developer', 'React Developer', 'Frontend Engineer', 'Problem Solver'],
}

export const accents = ['#4f46e5', '#059669', '#e11d48', '#d97706']

export const work = [
  { type: 'project', wide: true, thumb: true, title: 'TaskFlow — Todo App', text: 'A feature-rich task manager with a clean, recruiter-friendly structure and theme.', tags: ['React', 'Vite', 'Tailwind CSS'], live: '', repo: '' },
  { type: 'stat', n: 4, title: 'Projects built', text: 'Hands-on React and JavaScript projects.' },
  { type: 'stat', n: 45, title: 'Days of training', text: 'Certified at ThinkNext Technologies.' },
  { type: 'project', title: 'Weather App', text: 'Fetches live data from a weather API and shows current conditions.', tags: ['JavaScript', 'REST API'] },
  { type: 'project', wide: true, title: 'This Portfolio', text: 'Clean white theme, command palette, working contact form and a Node.js + Express backend.', tags: ['React', 'Node.js', 'Express'] },
  { type: 'project', title: 'Modern Login Page', text: 'Clean, responsive login UI.', tags: ['HTML', 'CSS', 'JavaScript'] },
]

export const experience = [
  { when: 'Class of 2026', title: 'BCA — Sant Baba Bhag Singh University', text: 'Bachelor of Computer Applications.' },
  { when: 'Certified', title: '45-Day Training — ThinkNext Technologies', text: 'Completed the 45-day training program and earned a certificate.' },
]

export const stack = ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Git & GitHub', 'AI-Assisted Web Development']

export const facts = [
  { b: 'BCA', s: 'Class of 2026' },
  { b: '4+', s: 'Projects built' },
  { b: '45 days', s: 'Industry training' },
]

// Shown in the About section (replaces the photo).
export const aboutCards = [
  { t: 'Frontend', d: 'Responsive, accessible interfaces with React and Tailwind CSS.' },
  { t: 'Backend basics', d: 'Node.js and Express APIs, REST integration and forms that really work.' },
  { t: 'AI-assisted building', d: 'I use AI tools to plan, build and debug websites faster, and I review every line before it ships.' },
]
