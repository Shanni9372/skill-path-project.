const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Skill = require('../models/Skill');
const Roadmap = require('../models/Roadmap');
const Resource = require('../models/Resource');

const connectDB = require('./db');

const skills = [
  // Web Development
  { skillName: 'HTML & CSS', category: 'Web Development', difficulty: 'Beginner', description: 'Foundations of web structure and styling. Learn semantic HTML5 and modern CSS3 including Flexbox and Grid.', estimatedHours: 40, tags: ['html', 'css', 'frontend'] },
  { skillName: 'JavaScript', category: 'Web Development', difficulty: 'Intermediate', description: 'Master the language of the web. ES6+, async programming, DOM manipulation, and modern JS patterns.', estimatedHours: 80, tags: ['javascript', 'js', 'frontend'] },
  { skillName: 'React.js', category: 'Web Development', difficulty: 'Intermediate', description: 'Build dynamic UIs with the most popular frontend library. Hooks, state management, and component architecture.', estimatedHours: 60, tags: ['react', 'frontend', 'components'] },
  { skillName: 'Node.js', category: 'Web Development', difficulty: 'Intermediate', description: 'Server-side JavaScript runtime. Build scalable backend services and REST APIs.', estimatedHours: 50, tags: ['node', 'backend', 'javascript'] },
  { skillName: 'MongoDB', category: 'Database', difficulty: 'Intermediate', description: 'NoSQL database. Schema design, CRUD operations, aggregation pipelines, and indexing strategies.', estimatedHours: 35, tags: ['mongodb', 'database', 'nosql'] },
  { skillName: 'TypeScript', category: 'Web Development', difficulty: 'Intermediate', description: 'Typed JavaScript at scale. Interfaces, generics, decorators, and advanced type system.', estimatedHours: 45, tags: ['typescript', 'types', 'frontend'] },
  { skillName: 'Next.js', category: 'Web Development', difficulty: 'Advanced', description: 'The React framework for production. SSR, SSG, API routes, and App Router.', estimatedHours: 55, tags: ['nextjs', 'react', 'ssr'] },
  { skillName: 'GraphQL', category: 'Web Development', difficulty: 'Advanced', description: 'API query language. Schema definition, resolvers, subscriptions, and Apollo client/server.', estimatedHours: 40, tags: ['graphql', 'api', 'backend'] },

  // Data Science
  { skillName: 'Python', category: 'Data Science', difficulty: 'Beginner', description: 'Versatile language for data science and automation. Syntax, OOP, and standard library essentials.', estimatedHours: 50, tags: ['python', 'programming'] },
  { skillName: 'Data Analysis', category: 'Data Science', difficulty: 'Intermediate', description: 'Analyze and visualize data with Pandas, NumPy, and Matplotlib. Statistical analysis and EDA.', estimatedHours: 60, tags: ['pandas', 'numpy', 'analysis'] },
  { skillName: 'Machine Learning', category: 'Data Science', difficulty: 'Advanced', description: 'Build predictive models with scikit-learn. Supervised, unsupervised, and ensemble methods.', estimatedHours: 100, tags: ['ml', 'sklearn', 'ai'] },
  { skillName: 'Deep Learning', category: 'Data Science', difficulty: 'Advanced', description: 'Neural networks with TensorFlow and PyTorch. CNNs, RNNs, transformers, and deployment.', estimatedHours: 120, tags: ['deep-learning', 'tensorflow', 'pytorch'] },

  // DevOps
  { skillName: 'Git & GitHub', category: 'DevOps', difficulty: 'Beginner', description: 'Version control fundamentals. Branching strategies, pull requests, and collaborative workflows.', estimatedHours: 20, tags: ['git', 'github', 'version-control'] },
  { skillName: 'Docker', category: 'DevOps', difficulty: 'Intermediate', description: 'Containerize applications. Dockerfiles, docker-compose, networking, and volumes.', estimatedHours: 35, tags: ['docker', 'containers', 'devops'] },
  { skillName: 'Kubernetes', category: 'DevOps', difficulty: 'Advanced', description: 'Container orchestration at scale. Pods, deployments, services, ingress, and Helm charts.', estimatedHours: 60, tags: ['kubernetes', 'k8s', 'orchestration'] },
  { skillName: 'CI/CD Pipelines', category: 'DevOps', difficulty: 'Intermediate', description: 'Automate testing and deployment. GitHub Actions, Jenkins, and deployment strategies.', estimatedHours: 30, tags: ['ci-cd', 'automation', 'deployment'] },

  // Mobile
  { skillName: 'React Native', category: 'Mobile Development', difficulty: 'Intermediate', description: 'Build iOS and Android apps with React. Navigation, native modules, and app store deployment.', estimatedHours: 70, tags: ['react-native', 'mobile', 'ios', 'android'] },
  { skillName: 'Flutter', category: 'Mobile Development', difficulty: 'Intermediate', description: 'Google\'s UI toolkit for cross-platform apps. Dart language, widgets, and state management.', estimatedHours: 75, tags: ['flutter', 'dart', 'mobile'] },

  // Cybersecurity
  { skillName: 'Network Security', category: 'Cybersecurity', difficulty: 'Intermediate', description: 'Fundamentals of network security. Protocols, firewalls, VPNs, and threat analysis.', estimatedHours: 50, tags: ['security', 'networking', 'firewall'] },
  { skillName: 'Ethical Hacking', category: 'Cybersecurity', difficulty: 'Advanced', description: 'Penetration testing methodologies. Vulnerability assessment, exploitation, and reporting.', estimatedHours: 80, tags: ['hacking', 'pentesting', 'security'] },
];

const roadmaps = [
  {
    title: 'Full Stack Web Developer',
    description: 'Become a complete web developer capable of building end-to-end applications from frontend to backend.',
    category: 'Web Development',
    estimatedDuration: '6-8 months',
    difficulty: 'Intermediate',
    color: '#6366f1',
    icon: '🌐',
  },
  {
    title: 'Data Scientist',
    description: 'Master data analysis, machine learning, and AI to extract insights and build intelligent systems.',
    category: 'Data Science',
    estimatedDuration: '8-12 months',
    difficulty: 'Advanced',
    color: '#f59e0b',
    icon: '📊',
  },
  {
    title: 'DevOps Engineer',
    description: 'Bridge development and operations. Automate infrastructure, CI/CD pipelines, and cloud deployments.',
    category: 'DevOps',
    estimatedDuration: '5-7 months',
    difficulty: 'Intermediate',
    color: '#10b981',
    icon: '⚙️',
  },
  {
    title: 'Mobile App Developer',
    description: 'Build cross-platform mobile applications for iOS and Android using modern frameworks.',
    category: 'Mobile Development',
    estimatedDuration: '5-6 months',
    difficulty: 'Intermediate',
    color: '#ec4899',
    icon: '📱',
  },
  {
    title: 'Cybersecurity Specialist',
    description: 'Protect systems and networks. Learn ethical hacking, security analysis, and defensive strategies.',
    category: 'Cybersecurity',
    estimatedDuration: '7-9 months',
    difficulty: 'Advanced',
    color: '#ef4444',
    icon: '🛡️',
  },
];

const seed = async () => {
  await connectDB();

  try {
    await Skill.deleteMany({});
    await Roadmap.deleteMany({});
    await Resource.deleteMany({});

    const createdSkills = await Skill.insertMany(skills);
    console.log(`✅ ${createdSkills.length} skills seeded`);

    // Map skill names to IDs
    const skillMap = {};
    createdSkills.forEach(s => { skillMap[s.skillName] = s._id; });

    // Assign skills to roadmaps
    const roadmapData = [
      {
        ...roadmaps[0],
        skills: [
          { skill: skillMap['HTML & CSS'], order: 1, isRequired: true },
          { skill: skillMap['JavaScript'], order: 2, isRequired: true },
          { skill: skillMap['React.js'], order: 3, isRequired: true },
          { skill: skillMap['Node.js'], order: 4, isRequired: true },
          { skill: skillMap['MongoDB'], order: 5, isRequired: true },
          { skill: skillMap['TypeScript'], order: 6, isRequired: false },
          { skill: skillMap['Next.js'], order: 7, isRequired: false },
          { skill: skillMap['GraphQL'], order: 8, isRequired: false },
        ],
      },
      {
        ...roadmaps[1],
        skills: [
          { skill: skillMap['Python'], order: 1, isRequired: true },
          { skill: skillMap['Data Analysis'], order: 2, isRequired: true },
          { skill: skillMap['Machine Learning'], order: 3, isRequired: true },
          { skill: skillMap['Deep Learning'], order: 4, isRequired: false },
        ],
      },
      {
        ...roadmaps[2],
        skills: [
          { skill: skillMap['Git & GitHub'], order: 1, isRequired: true },
          { skill: skillMap['Docker'], order: 2, isRequired: true },
          { skill: skillMap['CI/CD Pipelines'], order: 3, isRequired: true },
          { skill: skillMap['Kubernetes'], order: 4, isRequired: false },
        ],
      },
      {
        ...roadmaps[3],
        skills: [
          { skill: skillMap['JavaScript'], order: 1, isRequired: true },
          { skill: skillMap['React Native'], order: 2, isRequired: true },
          { skill: skillMap['Flutter'], order: 3, isRequired: false },
        ],
      },
      {
        ...roadmaps[4],
        skills: [
          { skill: skillMap['Network Security'], order: 1, isRequired: true },
          { skill: skillMap['Ethical Hacking'], order: 2, isRequired: true },
        ],
      },
    ];

    const createdRoadmaps = await Roadmap.insertMany(roadmapData);
    console.log(`✅ ${createdRoadmaps.length} roadmaps seeded`);

    // Resources
    const resources = [
      { title: 'MDN Web Docs - HTML', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML', type: 'Documentation', skillId: skillMap['HTML & CSS'], isFree: true },
      { title: 'The Odin Project', url: 'https://www.theodinproject.com', type: 'Course', skillId: skillMap['HTML & CSS'], isFree: true },
      { title: 'JavaScript.info', url: 'https://javascript.info', type: 'Documentation', skillId: skillMap['JavaScript'], isFree: true },
      { title: 'React Official Docs', url: 'https://react.dev', type: 'Documentation', skillId: skillMap['React.js'], isFree: true },
      { title: 'Node.js Official Guides', url: 'https://nodejs.org/en/docs/guides', type: 'Documentation', skillId: skillMap['Node.js'], isFree: true },
      { title: 'MongoDB University', url: 'https://university.mongodb.com', type: 'Course', skillId: skillMap['MongoDB'], isFree: true },
      { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook', type: 'Documentation', skillId: skillMap['TypeScript'], isFree: true },
      { title: 'Fast.ai Deep Learning', url: 'https://course.fast.ai', type: 'Course', skillId: skillMap['Deep Learning'], isFree: true },
      { title: 'Docker Official Docs', url: 'https://docs.docker.com', type: 'Documentation', skillId: skillMap['Docker'], isFree: true },
    ];

    const createdResources = await Resource.insertMany(resources);
    console.log(`✅ ${createdResources.length} resources seeded`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seed();
