import { Project, Experience, Skill } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Agrisaar',
    description: 'Agricultural marketplace platform connecting farmers with buyers, featuring real-time pricing, logistics, and payment integration.',
    image: '/projects/agrisaar.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'AWS'],
    liveUrl: 'https://agrisaar.com',
    category: 'fullstack'
  },
  {
    id: '2',
    title: 'Quotation Management System',
    description: 'Enterprise quotation management system with automated pricing, approval workflows, and comprehensive reporting.',
    image: '/projects/quotation.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'PDF Generation'],
    liveUrl: 'https://quotation.sterlingmotors.net.in',
    category: 'fullstack'
  },
  {
    id: '3',
    title: 'XtraGrow',
    description: 'Growth marketing platform with analytics dashboard, campaign management, and performance tracking.',
    image: '/projects/xtragrow.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js', 'EmailJS'],
    liveUrl: 'https://xtragrow.com',
    category: 'fullstack'
  },
  {
    id: '4',
    title: 'EzyBaazaar',
    description: 'E-commerce platform with inventory management, order processing, and multi-vendor support.',
    image: '/projects/ezybaazaar.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'Cloudinary'],
    liveUrl: 'https://app.ezybaazaar.com',
    category: 'fullstack'
  },
  {
    id: '5',
    title: 'Discount Feast',
    description: 'Deal aggregation platform featuring discount tracking, price comparison, and user reviews.',
    image: '/projects/discountfeast.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Web Scraping', 'Redis'],
    liveUrl: 'https://discountfeast.co.in',
    category: 'fullstack'
  }
];

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'BigHost India Pvt. Ltd.',
    position: 'MERN Stack Developer',
    duration: 'Mar 2024 - Present',
    description: [
      'Built scalable web applications including CRM systems, analytics dashboards, and e-commerce platforms',
      'Implemented role-based access control and secure API endpoints',
      'Developed real-time analytics and reporting features',
      'Integrated third-party services and payment gateways',
      'Optimized application performance and database queries'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'AWS', 'Stripe']
  },
  {
    id: '2',
    company: 'BigHost India Pvt. Ltd.',
    position: 'MERN Stack Intern',
    duration: 'Sep 2023 - Mar 2024',
    description: [
      'Assisted in developing reusable UI components and design systems',
      'Integrated REST APIs and implemented data fetching logic',
      'Collaborated on version control workflows and code reviews',
      'Contributed to responsive design implementation',
      'Participated in agile development processes'
    ],
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Git', 'REST APIs']
  }
];

export const skills: Skill[] = [
  // Frontend
  { name: 'React.js', icon: 'FaReact', category: 'frontend', proficiency: 90 },
  { name: 'TypeScript', icon: 'SiTypescript', category: 'frontend', proficiency: 85 },
  { name: 'JavaScript', icon: 'SiJavascript', category: 'frontend', proficiency: 90 },
  { name: 'HTML5', icon: 'FaHtml5', category: 'frontend', proficiency: 95 },
  { name: 'CSS3', icon: 'FaCss3Alt', category: 'frontend', proficiency: 90 },
  { name: 'Tailwind CSS', icon: 'SiTailwindcss', category: 'frontend', proficiency: 85 },
  { name: 'Framer Motion', icon: 'SiFramer', category: 'frontend', proficiency: 80 },
  
  // Backend
  { name: 'Node.js', icon: 'FaNodeJs', category: 'backend', proficiency: 85 },
  { name: 'Express.js', icon: 'SiExpress', category: 'backend', proficiency: 85 },
  { name: 'REST APIs', icon: 'FaServer', category: 'backend', proficiency: 90 },
  { name: 'JWT', icon: 'SiJsonwebtokens', category: 'backend', proficiency: 80 },
  { name: 'Socket.io', icon: 'SiSocketdotio', category: 'backend', proficiency: 75 },
  
  // Database
  { name: 'MongoDB', icon: 'SiMongodb', category: 'database', proficiency: 85 },
  { name: 'MySQL', icon: 'SiMysql', category: 'database', proficiency: 80 },
  { name: 'Redis', icon: 'SiRedis', category: 'database', proficiency: 70 },
  
  // Tools & Platforms
  { name: 'Git', icon: 'FaGitAlt', category: 'tools', proficiency: 90 },
  { name: 'AWS', icon: 'FaAws', category: 'tools', proficiency: 75 },
  { name: 'Docker', icon: 'FaDocker', category: 'tools', proficiency: 70 },
  { name: 'Postman', icon: 'SiPostman', category: 'tools', proficiency: 85 },
  { name: 'cPanel', icon: 'SiCpanel', category: 'tools', proficiency: 80 },
  { name: 'WordPress', icon: 'FaWordpress', category: 'tools', proficiency: 75 }
];

export const socialLinks = {
  linkedin: 'https://linkedin.com/in/ashwini-chavan',
  github: 'https://github.com/ashwini-chavan',
  email: 'mailto:ashwini.chavan@example.com'
};

export const personalInfo = {
  name: 'Ashwini Chavan',
  role: 'Full Stack Developer',
  location: 'Nashik, Maharashtra',
  email: 'ashwini.chavan@example.com',
  tagline: 'Building fast, scalable, and secure web applications with the MERN stack.',
  about: 'MERN Stack Developer experienced in building scalable web applications with MongoDB, Express.js, React.js, and Node.js. Skilled in secure APIs, reusable UI components, Git workflows, and CI/CD pipelines. Delivered CRM, dashboards, checkout, and E-commerce platforms with role-based access, real-time analytics, and third-party integrations.'
};

