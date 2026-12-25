// Update project URLs and personal details here. Use an empty string for links you don't have.
export const profile = {
  name: 'Dasu Sivarama Krishna',
  email: 'sivaramdasu35@gmail.com',
  location: 'Bengaluru, Karnataka, India',
  github: 'https://github.com/srk-the-dev',
  linkedin: 'https://www.linkedin.com/in/dasu-sivarama-krishna-7913b0290',
  portfolio: 'https://srk-the-dev.github.io/srk-portfolio',
  resume: './Siva_ATS_Optimized_Resume.pdf',
};

export const skills = [
  { title: 'Frontend development', icon: 'frontend', items: ['React.js', 'React Native', 'HTML5', 'CSS3', 'Expo', 'Expo Router', 'Bootstrap'] },
  { title: 'Programming', icon: 'code', items: ['Python', 'JavaScript', 'TypeScript'] },
  { title: 'Backend & databases', icon: 'database', items: ['Node.js (Basic)', 'Express.js (Basic)', 'REST APIs', 'SQL', 'MongoDB'] },
  { title: 'Libraries & tools', icon: 'tools', items: ['Pandas', 'NumPy', 'Axios', 'Google Sheets'] },
  { title: 'Software development', icon: 'components', items: ['React Hooks', 'Context API', 'State Management', 'API Integration', 'Component-Based Architecture', 'Responsive Web Design'] },
  { title: 'Version control', icon: 'git', items: ['Git', 'GitHub'] },
];

export const experiences = [
  {
    role: 'AI Trainee', company: 'Renuza Technologies Pvt. Ltd.', period: 'Sep 2024 – Aug 2025',
    type: 'Professional IT experience',
    points: [
      'Developed responsive and user-friendly web applications using React.js, JavaScript, HTML5 and CSS3.',
      'Built reusable React components for better maintainability, consistency and scalability.',
      'Implemented dynamic interfaces using React Hooks, props, state management and event handling.',
      'Integrated REST APIs to fetch, display and manage dynamic data.',
      'Debugged, troubleshot and optimized code to improve application functionality and performance.',
      'Completed hands-on Python training in programming fundamentals, data manipulation and problem-solving.',
    ],
  },
  {
    role: 'CEC Executive', company: 'Medvice Solutions India Pvt. Ltd.', period: 'Sep 2025 – Jul 2026',
    type: 'Operations & technical documentation',
    points: [
      'Handled customer queries, resolved service issues and coordinated with technical teams.',
      'Designed user manuals, professional templates and product images for product documentation and presentation.',
      'Managed work orders, Excel trackers, RFQs and vendor coordination.',
    ],
  },
];

export const projects = [
  {
    id: 'myshoppy', title: 'MyShoppy', subtitle: 'React Native E-Commerce Application',
    type: 'Personal', period: 'Jun 2026 – Jul 2026', visual: 'shop',
    description: 'A mobile shopping application for household products, featuring category browsing, product search, filters and a complete cart-to-checkout experience.',
    highlights: ['React Native & TypeScript', 'Context API cart and checkout', 'AsyncStorage login persistence', 'Expo Router tab and drawer navigation'],
    tags: ['React Native', 'Expo Router', 'TypeScript', 'Context API', 'AsyncStorage'],
    liveUrl: '', repoUrl: '',
  },
  {
    id: 'renuza', title: 'Company Website Development', subtitle: 'Renuza Technologies Pvt. Ltd.',
    type: 'Professional', period: 'Jan 2025 – Apr 2025', visual: 'web',
    description: 'Responsive business website with product listings, sorting and filtering, inquiry form validation and Google Sheets integration.',
    highlights: ['Dynamic product listing pages', 'Google Sheets inquiry storage', 'Mobile and cross-browser optimization', 'Semantic HTML and SEO practices'],
    tags: ['React.js', 'HTML5', 'CSS3', 'Bootstrap'],
    liveUrl: 'https://srk-the-dev.github.io/renuza_Technologies/', repoUrl: '',
  },
  {
    id: 'weather', title: 'Weather Report', subtitle: 'Weather Report Web Application',
    type: 'Personal', period: 'Mar 2024 – Apr 2024', visual: 'weather',
    description: 'Responsive weather app with the OpenWeatherMap API, location detection and condition-based weather icons.',
    highlights: ['OpenWeatherMap API integration', 'Geolocation API', 'Dynamic weather information', 'GitHub Pages deployment'],
    tags: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    liveUrl: 'https://srk-the-dev.github.io/weatherNow/', repoUrl: '',
  },
  {
    id: 'portfolio', title: 'Personal Portfolio Website', subtitle: 'SRK Web & Designs',
    type: 'Personal', period: 'Feb 2024 – Mar 2024', visual: 'portfolio',
    description: 'Personal React portfolio with responsive sections, smooth navigation, a validated contact form and GitHub Pages deployment.',
    highlights: ['React.js components', 'Responsive layouts and animations', 'Contact form validation', 'GitHub Pages deployment'],
    tags: ['React.js', 'CSS3', 'GitHub Pages'],
    liveUrl: profile.portfolio, repoUrl: 'https://github.com/srk-the-dev/srk-portfolio',
  },
  {
    id: 'iot', title: 'Blockchain-Based IoT Authentication', subtitle: 'Academic project',
    type: 'Academic', period: 'Dec 2023 – Apr 2024', visual: 'iot',
    description: 'Academic exploration of decentralized identity verification for IoT devices using blockchain and simulated smart contracts.',
    highlights: ['Device registration simulation', 'Decentralized identity verification', 'Tamper-resistant device data'],
    tags: ['Blockchain', 'IoT', 'Smart Contracts'],
    liveUrl: '', repoUrl: '',
  },
];
