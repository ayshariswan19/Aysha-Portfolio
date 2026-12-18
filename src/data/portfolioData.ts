import type { PublicPortfolioPayload } from '../types/portfolio';

export const STATIC_PORTFOLIO_DATA: PublicPortfolioPayload = {
  profile: {
    fullName: 'Aysha Riswan',
    professionalTitle: 'Aspiring Data Analyst',
    heroBadge: 'Data Analytics Portfolio',
    heroIntro: 'Turning data into clear insights and meaningful decisions.',
    shortBio: 'ICT undergraduate interested in data analysis, visualization, and problem solving.',
    aboutMe: 'I am an Information Communication Technology undergraduate at the University of Vavuniya, developing skills in data analysis, databases, and visualization. I enjoy learning how data can help explain problems and support better decisions.',
    degree: 'Bachelor of Information Communication Technology (Honours)',
    faculty: 'Faculty of Technological Studies',
    university: 'University of Vavuniya',
    location: 'Sri Lanka',
    email: 'ayshariswan22@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/aysha-riswan-bb8613366',
    githubUrl: 'https://github.com/ayshariswan19',
    availabilityText: 'Open to learning opportunities',
    isAvailable: true,
    profilePhotoUrl: '/src/assets/images/aysha_professional_portrait_1797427582882.jpg',
    expertiseQuote: 'Curiosity, careful analysis, and continuous learning.',
    heroMetricValue: 'ICT',
    heroMetricLabel: 'Undergraduate'
  },
  settings: {
    siteTitle: 'Aysha Riswan | Data Analyst Portfolio',
    metaDescription: 'Portfolio of Aysha Riswan, an ICT undergraduate interested in data analytics.',
    heroHeadline: 'Data Analyst',
    leftSidebarText: 'DATA ANALYTICS',
    rightSidebarText: 'PORTFOLIO',
    footerCopyright: '© 2026 Aysha Riswan. All rights reserved.',
    footerTagline: 'Learning, analysing, and growing with data.'
  },
  skills: [
    { id: 1, name: 'Python', proficiency: 70, category: 'Programming', description: 'Programming for data tasks', displayOrder: 1 },
    { id: 2, name: 'SQL', proficiency: 70, category: 'Database', description: 'Querying and managing relational data', displayOrder: 2 },
    { id: 3, name: 'Microsoft Excel', proficiency: 80, category: 'Data Analysis', description: 'Spreadsheets and data analysis', displayOrder: 3 },
    { id: 4, name: 'Power BI', proficiency: 65, category: 'Data Visualization', description: 'Interactive dashboards and reports', displayOrder: 4 },
    { id: 5, name: 'Pandas', proficiency: 60, category: 'Python Libraries', description: 'Data manipulation and analysis', displayOrder: 5 },
    { id: 6, name: 'NumPy', proficiency: 60, category: 'Python Libraries', description: 'Numerical computing', displayOrder: 6 },
    { id: 7, name: 'Matplotlib', proficiency: 60, category: 'Data Visualization', description: 'Data visualization with Python', displayOrder: 7 },
    { id: 8, name: 'Seaborn', proficiency: 55, category: 'Data Visualization', description: 'Statistical data visualization', displayOrder: 8 },
    { id: 9, name: 'Data Visualization', proficiency: 65, category: 'Data Visualization', description: 'Presenting data clearly', displayOrder: 9 }
  ],
  competencies: [
    { id: 1, title: 'Data Analysis', description: 'Exploring datasets to identify patterns and useful information.', iconName: 'chart-no-axes-combined', displayOrder: 1 },
    { id: 2, title: 'Problem Solving', description: 'Breaking down questions and approaching them step by step.', iconName: 'lightbulb', displayOrder: 2 },
    { id: 3, title: 'Database Management', description: 'Working with structured data and SQL queries.', iconName: 'database', displayOrder: 3 },
    { id: 4, title: 'Data Visualization', description: 'Communicating findings through charts and dashboards.', iconName: 'chart-pie', displayOrder: 4 }
  ],
  projects: [
    {
      id: 1,
      projectNumber: '01',
      year: '2026',
      title: 'University Food Delivery System',
      subtitle: 'IoT & Mobile Application Concept',
      description:
        'IoT-based university food delivery mobile application concept. Explored database functionality and mobile application workflows.',
      insights:
        'IoT-based university food delivery mobile application concept. Explored database functionality and mobile application workflows.',
      technologies: ['IoT', 'Database', 'Mobile App'],
      thumbnailUrl: '',
      galleryImages: [],
      githubUrl: '',
      liveDemoUrl: '',
      isPublished: true,
      displayOrder: 1,
    },
    {
      id: 2,
      projectNumber: '02',
      year: '2025',
      title: 'Smart Delay Protection Multi-Plug Extension Board',
      subtitle: 'Electronic Delay-Protection Hardware Project',
      description:
        'Electronic delay-protection project for a multi-plug extension board. Applied hardware concepts and technical problem-solving.',
      insights:
        'Electronic delay-protection project for a multi-plug extension board. Applied hardware concepts and technical problem-solving.',
      technologies: ['Electronics', 'Hardware', 'Delay Protection'],
      thumbnailUrl: '',
      galleryImages: [],
      githubUrl: '',
      liveDemoUrl: '',
      isPublished: true,
      displayOrder: 2,
    },
    {
      id: 3,
      projectNumber: '03',
      year: '2025',
      title: 'Arduino Temperature-Controlled Fan',
      subtitle: 'Arduino Temperature Sensing & Automation',
      description:
        'Arduino-based temperature-controlled fan. Used temperature sensing and automated fan-control concepts.',
      insights:
        'Arduino-based temperature-controlled fan. Used temperature sensing and automated fan-control concepts.',
      technologies: ['Arduino', 'Temperature Sensing', 'Automation'],
      thumbnailUrl: '',
      galleryImages: [],
      githubUrl: '',
      liveDemoUrl: '',
      isPublished: true,
      displayOrder: 3,
    },
  ],
  certificates: [],
  resume: {
    id: 1,
    originalFilename: 'Aysha_Riswan_CV.pdf',
    fileUrl: '/assets/aistudio/Aysha_Riswan_CV_ef9b81c3.pdf',
    fileSizeBytes: 342598,
    uploadedAt: '2026-12-18T14:11:00Z'
  },
  testimonials: []
};
