/* =====================================================================
   CV DATA — Michael
   ---------------------------------------------------------------------
   EVERY piece of content on the site is pulled from this file. Edit the
   values below; you never have to touch the HTML.
   Source: Michael_CV_ATS.pdf + LinkedIn profile.
   ===================================================================== */

window.PORTFOLIO = {
  /* ---------------------------------------------------------------
     1. PROFILE
  --------------------------------------------------------------- */
  profile: {
    name: 'Michael',
    role: 'Developer',
    tagline: 'Driven developer focused on scalable systems and continuous improvement.',
    summary:
      'Developer with a deliberately broad range: frontend work in React.js, Vue.js, and Laravel; robotics and IoT teaching at Bionix Edutekno Indonesia; and cybersecurity foundations from the Cisco Networking Academy. Most at home on problems that cross disciplines — shipping interfaces, guiding students through hardware, and reasoning about how systems break.',
    // Three areas shown right under the hero headline
    disciplines: [
      { label: 'Web engineering', note: 'React · Vue · Laravel' },
      { label: 'Robotics & IoT', note: 'Teaching & hands-on builds' },
      { label: 'Cybersecurity', note: 'Cisco foundations' }
    ],
    location: 'Bogor, West Java, Indonesia',
    availability: 'Open to work',
    // Optional: drop a photo at assets/img/profile.jpg and set the path here
    photo: null,
    initials: 'M',
    timezone: 'UTC+7 · WIB'
  },

  /* ---------------------------------------------------------------
     2. CONTACT & ACTIONS
  --------------------------------------------------------------- */
  contact: {
    email: 'michael.ekeng990@gmail.com',
    phoneDisplay: '+62 895-2470-5646',
    phoneRaw: '+6289524705646',
    whatsapp: 'https://wa.me/6289524705646?text=Hi%20Michael%2C%20I%20found%20your%20portfolio.',
    linkedin: 'https://www.linkedin.com/in/michael-aa255330b',
    linkedinLabel: 'linkedin.com/in/michael-aa255330b',
    cvPath: './assets/cv/Michael_CV_ATS.pdf',
    cvLabel: 'Michael_CV_ATS.pdf'
  },

  /* ---------------------------------------------------------------
     3. QUICK STATS
  --------------------------------------------------------------- */
  stats: [
    { value: '2021', label: 'Started learning software engineering' },
    { value: '04', label: 'Professional roles & internships' },
    { value: '03', label: 'Focus domains: web, robotics, security' },
    { value: '03', label: 'Languages spoken' }
  ],

  /* ---------------------------------------------------------------
     4. SKILLS — used by the marquee and the skill grid
  --------------------------------------------------------------- */
  skills: [
    { name: 'React.js', group: 'Frontend' },
    { name: 'Vue.js', group: 'Frontend' },
    { name: 'JavaScript', group: 'Frontend' },
    { name: 'HTML5', group: 'Frontend' },
    { name: 'CSS3', group: 'Frontend' },
    { name: 'Responsive UI', group: 'Frontend' },
    { name: 'Cross-Browser', group: 'Frontend' },
    { name: 'Laravel', group: 'Backend' },
    { name: 'PHP', group: 'Backend' },
    { name: 'Blade', group: 'Backend' },
    { name: 'Git', group: 'Tools' },
    { name: 'GitHub', group: 'Tools' },
    { name: 'VS Code', group: 'Tools' },
    { name: 'Microsoft Office', group: 'Tools' },
    { name: 'Data Validation', group: 'Data' },
    { name: 'Cybersecurity', group: 'Security' },
    { name: 'Robotics', group: 'Robotics' },
    { name: 'Internet of Things', group: 'Other' }
  ],

  /* ---------------------------------------------------------------
     4b. INTERESTS — shown in the About card
  --------------------------------------------------------------- */
  interests: ['Cybersecurity', 'Robotics & IoT', 'Web engineering', 'Systems & infrastructure'],

  skillGroups: [
    {
      title: 'Frontend',
      note: 'Interfaces that are fast, tidy, and consistent across browsers.',
      items: ['React.js', 'Vue.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI']
    },
    {
      title: 'Backend & Data',
      note: 'Application logic, document handling, and data quality.',
      items: ['Laravel', 'PHP', 'Blade', 'Data Validation', 'Data Migration']
    },
    {
      title: 'Robotics & IoT',
      note: 'Classroom and hands-on builds, from logic to sensors.',
      items: ['Robotics', 'Internet of Things', 'Teaching']
    },
    {
      title: 'Security',
      note: 'Foundations from the Cisco Networking Academy.',
      items: ['Cybersecurity']
    },
    {
      title: 'Tools & Collaboration',
      note: 'Version control and team documentation workflows.',
      items: ['Git', 'GitHub', 'VS Code', 'Microsoft Office']
    }
  ],

  /* ---------------------------------------------------------------
     5. EXPERIENCE — interactive timeline (click for details)
  --------------------------------------------------------------- */
  experience: [
    {
      id: 'bionix',
      role: 'Robotics Instructor',
      company: 'Bionix Edutekno Indonesia',
      type: 'Part-time',
      period: 'Aug 2026 — Present',
      duration: '5 mos',
      year: '2026',
      location: 'Bogor, West Java',
      mode: 'On-site',
      current: true,
      summary:
        'Teaching robotics and the Internet of Things across a wide age range — from grades 5–6 in primary school up to vocational high school.',
      achievements: [
        'Designed and delivered robotics and IoT lessons for students from grades 5–6 up to vocational high school (SMK) level.',
        'Guided students hands-on through assembly, programming, and troubleshooting of their robotics projects.',
        'Kept class progress measurable with layered lesson modules that stay approachable at every level.'
      ],
      stack: ['Robotics', 'IoT', 'Teaching', 'Problem Solving']
    },
    {
      id: 'pakkodian',
      role: 'Data Entry Clerk',
      company: 'PT Pakkodian',
      type: 'Internship',
      period: 'Jun 2024 — Sep 2024',
      duration: '4 mos',
      year: '2024',
      location: 'Greater Jakarta',
      mode: '',
      current: false,
      summary:
        'Safeguarded company data integrity through validation, migration, and high-volume data entry.',
      achievements: [
        'Coordinated with relevant teams on data validation and verification.',
        'Migrated data from legacy systems to the new platform while preserving integrity and quality.',
        'Entered and updated records in digital databases with a high degree of accuracy.',
        'Sped up information retrieval and reporting through a cleaner, better-structured dataset.'
      ],
      stack: ['Data Entry', 'Data Validation', 'Data Migration', 'Microsoft Office']
    },
    {
      id: 'ciptadra',
      role: 'Frontend Developer',
      company: 'PT Ciptadra Softindo',
      type: 'Internship',
      period: 'Jan 2024 — Mar 2024',
      duration: '3 mos',
      year: '2024',
      location: 'Depok, West Java',
      mode: '',
      current: false,
      summary:
        'Built Laravel-based E-Office pages and managed code versioning through Git branches.',
      achievements: [
        'Contributed to the development of website pages using Laravel.',
        'Managed version control by committing code to Git branches.',
        'Helped implement E-Office features that improved document management and internal communication.'
      ],
      stack: ['Laravel', 'PHP', 'Git', 'E-Office']
    },
    {
      id: 'junior',
      role: 'Junior Programmer',
      company: 'PT Ciptadra Softindo',
      type: 'Internship',
      period: 'Jan 2023 — Mar 2023',
      duration: '3 mos',
      year: '2023',
      location: 'Depok, West Java',
      mode: '',
      current: false,
      summary:
        'An early programming role with the same team before moving into frontend development.',
      achievements: [],
      stack: ['Programming', 'Git', 'Teamwork']
    }
  ],

  /* ---------------------------------------------------------------
     6. EDUCATION
  --------------------------------------------------------------- */
  education: [
    {
      school: 'SMK Wirabuana 2',
      degree: 'Computer Engineering · Software Engineering',
      period: 'Jul 2021 — Jul 2024',
      location: 'Citayam, Bogor Regency',
      focus: ['Front-End Development', 'Internet of Things (IoT)', 'Software Engineering']
    }
  ],

  /* ---------------------------------------------------------------
     7. CERTIFICATIONS & TRAINING
  --------------------------------------------------------------- */
  certifications: [
    {
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      date: 'Nov 2026',
      tag: 'Cybersecurity'
    },
    {
      title: 'Software Engineering Certification',
      issuer: 'PT. Wirabuana Jala Makmur',
      date: 'Jun 2024',
      tag: 'Software Engineering'
    },
    {
      title: 'Microsoft Office Specialist',
      issuer: 'LCC LPK Lentera Azzahra',
      date: 'Jun 2024',
      tag: 'Productivity'
    }
  ],

  /* ---------------------------------------------------------------
     8. LANGUAGES
  --------------------------------------------------------------- */
  languages: [
    { name: 'Indonesian', level: 'Native', value: 100 },
    { name: 'English', level: 'A2 · Pre-intermediate', value: 55 },
    { name: 'Japanese', level: 'A1 · Elementary', value: 25 }
  ],

  /* ---------------------------------------------------------------
     9. WORKING PRINCIPLES (small card in the hero)
  --------------------------------------------------------------- */
  focus: [
    'Interfaces that stay light and easy to use',
    'Code that reads clean and stays maintainable',
    'Security-minded defaults, even in small projects'
  ]
};
