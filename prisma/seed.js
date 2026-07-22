// prisma/seed.js
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create Mentors
  const mentor1 = await prisma.mentor.create({
    data: {
      name: 'Rahul Sharma',
      email: 'rahul@evanshi.com',
      photo: 'https://randomuser.me/api/portraits/men/32.jpg',
      expertise: [
        'Full Stack Development',
        'Cloud Architecture',
        'System Design',
      ],
      experience: 10,
      certifications: [
        'AWS Solutions Architect Professional',
        'Google Cloud Professional Cloud Architect',
        'MongoDB Certified Developer',
      ],
      technologies: [
        'React',
        'Next.js',
        'Node.js',
        'PostgreSQL',
        'AWS',
        'Docker',
        'Kubernetes',
      ],
      linkedin: 'https://linkedin.com/in/rahulsharma',
      github: 'https://github.com/rahulsharma',
      philosophy:
        'Learning by building real-world projects that solve actual problems',
      signatureProject:
        'Built a scalable fintech platform processing $10M+ transactions monthly',
    },
  });

  const mentor2 = await prisma.mentor.create({
    data: {
      name: 'Priya Patel',
      email: 'priya@evanshi.com',
      photo: 'https://randomuser.me/api/portraits/women/44.jpg',
      expertise: ['UI/UX Design', 'Frontend Development', 'Design Systems'],
      experience: 8,
      certifications: [
        'Google UX Design Professional Certificate',
        'Interaction Design Foundation Certified',
        'Figma Expert Certification',
      ],
      technologies: [
        'React',
        'Vue.js',
        'Figma',
        'Flutter',
        'Tailwind CSS',
        'Storybook',
      ],
      linkedin: 'https://linkedin.com/in/priyapatel',
      github: 'https://github.com/priyapatel',
      philosophy:
        'Design thinking first, code second. Empathy drives great products.',
      signatureProject:
        'Designed award-winning healthcare app used by 500K+ patients',
    },
  });

  const mentor3 = await prisma.mentor.create({
    data: {
      name: 'Arjun Mehta',
      email: 'arjun@evanshi.com',
      photo: 'https://randomuser.me/api/portraits/men/62.jpg',
      expertise: [
        'Artificial Intelligence',
        'Machine Learning',
        'Data Science',
      ],
      experience: 12,
      certifications: [
        'TensorFlow Developer Certificate',
        'AWS Machine Learning Specialty',
        'Deep Learning Specialization (deeplearning.ai)',
      ],
      technologies: [
        'Python',
        'TensorFlow',
        'PyTorch',
        'Scikit-learn',
        'AWS SageMaker',
        'Kubernetes',
      ],
      linkedin: 'https://linkedin.com/in/arjunmehta',
      github: 'https://github.com/arjunmehta',
      philosophy: 'AI should be accessible to everyone. Demystify the complex.',
      signatureProject:
        'Developed ML model achieving 98% accuracy in predictive maintenance',
    },
  });

  const mentor4 = await prisma.mentor.create({
    data: {
      name: 'Sneha Reddy',
      email: 'sneha@evanshi.com',
      photo: 'https://randomuser.me/api/portraits/women/28.jpg',
      expertise: ['DevOps', 'Cloud Computing', 'Site Reliability Engineering'],
      experience: 9,
      certifications: [
        'AWS DevOps Engineer Professional',
        'Azure DevOps Engineer Expert',
        'Certified Kubernetes Administrator',
      ],
      technologies: [
        'Docker',
        'Kubernetes',
        'Jenkins',
        'Terraform',
        'AWS',
        'Azure',
        'Prometheus',
      ],
      linkedin: 'https://linkedin.com/in/snehareddy',
      github: 'https://github.com/snehareddy',
      philosophy: 'Automation is the key to scalable, reliable systems',
      signatureProject:
        'Architected CI/CD pipeline reducing deployment time from hours to minutes',
    },
  });

  // Create Programs
  const program1 = await prisma.program.create({
    data: {
      title: 'Full Stack Development Bootcamp',
      slug: 'full-stack-development-bootcamp',
      description:
        'Comprehensive bootcamp covering modern frontend and backend development',
      category: 'FULL_STACK',
      duration: '6 Months',
      skillLevel: 'BEGINNER',
      technologies: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'React',
        'Next.js',
        'Node.js',
        'Express',
        'PostgreSQL',
      ],
      price: 49999,
      mentorId: mentor1.id,
      syllabus: {
        modules: [
          {
            title: 'Web Fundamentals',
            duration: '4 Weeks',
            topics: [
              'HTML5 Semantic',
              'CSS3 & Flexbox/Grid',
              'Responsive Design',
              'Web Accessibility',
            ],
          },
          {
            title: 'JavaScript Mastery',
            duration: '8 Weeks',
            topics: [
              'ES6+ Features',
              'Async Programming',
              'DOM Manipulation',
              'Error Handling',
            ],
          },
          {
            title: 'Frontend Development',
            duration: '8 Weeks',
            topics: [
              'React Fundamentals',
              'State Management',
              'Next.js',
              'Testing',
            ],
          },
          {
            title: 'Backend Development',
            duration: '8 Weeks',
            topics: ['Node.js', 'Express.js', 'REST APIs', 'Authentication'],
          },
          {
            title: 'Database & DevOps',
            duration: '4 Weeks',
            topics: ['PostgreSQL', 'MongoDB', 'Docker', 'AWS Deployment'],
          },
          {
            title: 'Capstone Project',
            duration: '4 Weeks',
            topics: [
              'Full Stack Application',
              'Code Review',
              'Deployment',
              'Presentation',
            ],
          },
        ],
      },
    },
  });

  const program2 = await prisma.program.create({
    data: {
      title: 'UI/UX Design Professional',
      slug: 'ui-ux-design-professional',
      description: 'Master the art of user interface and experience design',
      category: 'UI_UX',
      duration: '4 Months',
      skillLevel: 'BEGINNER',
      technologies: [
        'Figma',
        'Adobe XD',
        'Sketch',
        'Principle',
        'Maze',
        'Hotjar',
      ],
      price: 34999,
      mentorId: mentor2.id,
      syllabus: {
        modules: [
          {
            title: 'Design Fundamentals',
            duration: '3 Weeks',
            topics: [
              'Color Theory',
              'Typography',
              'Layout',
              'Visual Hierarchy',
            ],
          },
          {
            title: 'User Research',
            duration: '3 Weeks',
            topics: [
              'User Interviews',
              'Surveys',
              'Persona Creation',
              'Journey Mapping',
            ],
          },
          {
            title: 'UX Design',
            duration: '4 Weeks',
            topics: [
              'Information Architecture',
              'Wireframing',
              'Prototyping',
              'Usability Testing',
            ],
          },
          {
            title: 'UI Design',
            duration: '4 Weeks',
            topics: [
              'Visual Design',
              'Design Systems',
              'Micro-interactions',
              'Responsive Design',
            ],
          },
          {
            title: 'Portfolio Project',
            duration: '2 Weeks',
            topics: [
              'End-to-end Case Study',
              'Presentation',
              'Portfolio Building',
            ],
          },
        ],
      },
    },
  });

  const program3 = await prisma.program.create({
    data: {
      title: 'AI & Machine Learning',
      slug: 'ai-machine-learning',
      description:
        'Deep dive into artificial intelligence and machine learning',
      category: 'AI_ML',
      duration: '6 Months',
      skillLevel: 'INTERMEDIATE',
      technologies: [
        'Python',
        'NumPy',
        'Pandas',
        'Scikit-learn',
        'TensorFlow',
        'PyTorch',
      ],
      price: 59999,
      mentorId: mentor3.id,
      syllabus: {
        modules: [
          {
            title: 'Python for Data Science',
            duration: '4 Weeks',
            topics: ['Python Basics', 'NumPy', 'Pandas', 'Data Visualization'],
          },
          {
            title: 'Statistics & Mathematics',
            duration: '4 Weeks',
            topics: [
              'Probability',
              'Linear Algebra',
              'Calculus',
              'Optimization',
            ],
          },
          {
            title: 'Machine Learning',
            duration: '8 Weeks',
            topics: [
              'Supervised Learning',
              'Unsupervised Learning',
              'Model Evaluation',
            ],
          },
          {
            title: 'Deep Learning',
            duration: '8 Weeks',
            topics: ['Neural Networks', 'CNN', 'RNN', 'Transfer Learning'],
          },
          {
            title: 'MLOps & Deployment',
            duration: '4 Weeks',
            topics: [
              'Model Deployment',
              'API Development',
              'Cloud ML Services',
              'Monitoring',
            ],
          },
        ],
      },
    },
  });

  // Create Courses
  await prisma.course.createMany({
    data: [
      {
        title: 'React.js Masterclass',
        slug: 'react-js-masterclass',
        description: 'Master React from fundamentals to advanced patterns',
        duration: '8 Weeks',
        level: 'INTERMEDIATE',
        price: 14999,
        programId: program1.id,
        technologies: ['React', 'Redux', 'Next.js', 'Jest'],
        mentorName: mentor1.name,
        projects: 5,
        certificate: true,
      },
      {
        title: 'Node.js Backend Development',
        slug: 'nodejs-backend-development',
        description: 'Build scalable backend systems with Node.js',
        duration: '6 Weeks',
        level: 'INTERMEDIATE',
        price: 12999,
        programId: program1.id,
        technologies: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
        mentorName: mentor1.name,
        projects: 4,
        certificate: true,
      },
      {
        title: 'Figma Design Systems',
        slug: 'figma-design-systems',
        description: 'Create professional design systems in Figma',
        duration: '4 Weeks',
        level: 'BEGINNER',
        price: 9999,
        programId: program2.id,
        technologies: ['Figma', 'Design Tokens', 'Components', 'Auto Layout'],
        mentorName: mentor2.name,
        projects: 3,
        certificate: true,
      },
      {
        title: 'Python for AI',
        slug: 'python-for-ai',
        description: 'Python programming focused on AI and ML applications',
        duration: '6 Weeks',
        level: 'BEGINNER',
        price: 11999,
        programId: program3.id,
        technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Jupyter'],
        mentorName: mentor3.name,
        projects: 4,
        certificate: true,
      },
    ],
  });

  // Create Internships
  await prisma.internship.createMany({
    data: [
      {
        title: 'Full Stack Developer Intern',
        description: 'Work on live client projects with senior developers',
        type: 'PAID',
        duration: '6 Months',
        stipend: '₹15,000 - ₹25,000',
        requirements: ['JavaScript', 'React', 'Node.js', 'Git'],
        mentorId: mentor1.id,
        spots: 10,
      },
      {
        title: 'UI/UX Design Intern',
        description: 'Design interfaces for real products and startups',
        type: 'PAID',
        duration: '4 Months',
        stipend: '₹12,000 - ₹20,000',
        requirements: ['Figma', 'Design Principles', 'Portfolio'],
        mentorId: mentor2.id,
        spots: 5,
      },
      {
        title: 'DevOps Engineering Intern',
        description: 'Learn cloud infrastructure and automation',
        type: 'PAID',
        duration: '6 Months',
        stipend: '₹18,000 - ₹30,000',
        requirements: [
          'Linux',
          'Basic scripting',
          'Networking',
          'Docker basics',
        ],
        mentorId: mentor4.id,
        spots: 5,
      },
    ],
  });

  // Create Testimonials
  await prisma.testimonial.createMany({
    data: [
      {
        studentName: 'Amit Kumar',
        role: 'Senior Software Engineer',
        company: 'Google',
        content:
          'EVANSHI SOLUTION transformed my career completely. The hands-on training approach and mentorship helped me crack Google interviews.',
        beforeRole: 'College Student',
        afterRole: 'Senior Software Engineer',
        salary: '₹45 LPA',
        photo: 'https://randomuser.me/api/portraits/men/22.jpg',
        featured: true,
      },
      {
        studentName: 'Neha Singh',
        role: 'Product Designer',
        company: 'Flipkart',
        content:
          'The design thinking approach changed my perspective. From graphic designer to product designer, EVANSHI made the transition smooth.',
        beforeRole: 'Graphic Designer',
        afterRole: 'Product Designer',
        salary: '₹28 LPA',
        photo: 'https://randomuser.me/api/portraits/women/22.jpg',
        featured: true,
      },
      {
        studentName: 'Rohit Verma',
        role: 'ML Engineer',
        company: 'Microsoft',
        content:
          'The AI/ML course was comprehensive and practical. The mentorship from industry experts was invaluable.',
        beforeRole: 'Data Analyst',
        afterRole: 'ML Engineer',
        salary: '₹35 LPA',
        photo: 'https://randomuser.me/api/portraits/men/42.jpg',
        featured: true,
      },
    ],
  });

  // Create FAQs
  await prisma.fAQ.createMany({
    data: [
      {
        question: 'What is the duration of your training programs?',
        answer:
          'Our programs range from 3-6 months depending on the course. The Full Stack Development Bootcamp is 6 months.',
        category: 'COURSES',
        order: 1,
      },
      {
        question: 'Do you provide placement assistance?',
        answer:
          'Yes! We have a dedicated placement cell with 200+ hiring partners. 95% of our students get placed within 3 months.',
        category: 'PLACEMENT',
        order: 2,
      },
      {
        question: 'Are the internships paid?',
        answer:
          'Yes, most internships are paid with stipends ranging from ₹10,000 to ₹30,000 per month.',
        category: 'INTERNSHIPS',
        order: 3,
      },
      {
        question: 'What are the prerequisites for enrolling?',
        answer:
          'For beginner courses, basic computer knowledge is sufficient. We assess your skills for advanced courses.',
        category: 'ADMISSIONS',
        order: 4,
      },
    ],
  });

  console.log('✅ Database seeded successfully!');
  console.log('👨‍🏫 Created 4 mentors');
  console.log('📚 Created 3 programs and 4 courses');
  console.log('💼 Created 3 internships');
  console.log('⭐ Created 3 testimonials');
  console.log('❓ Created 4 FAQs');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
