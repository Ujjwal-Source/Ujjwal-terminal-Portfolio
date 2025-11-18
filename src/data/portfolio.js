export const portfolioData = {
  personal: {
    name: "Ujjwal Kumar Tiwari",
    title: "Final Year B.Tech CSE Student",
    tagline: "Building the future, one commit at a time 💻",
    university: "Maharishi Markandeshwar University",
    cgpa: "7.09/10.0",
    graduationYear: "2026",
    location: "Bihar, India",
    email: "ujjwalkumartiwaria@gmail.com",
    phone: "+91 9798413001",
    github: "https://github.com/Ujjwal-Source",
    linkedin: "https://www.linkedin.com/in/ujjwal-dev",
    portfolio: "https://ujjwal-portfolio.netlify.app",
    resume: "/resume.pdf",
  },

  about: {
    intro:
      "Hey there! 👋 I'm Ujjwal Kumar Tiwari, a passionate Computer Science Engineering student in my final year at Maharishi Markandeshwar University. With a strong foundation in full-stack development and a knack for automation, I build solutions that make a real difference.",

    whatIDo: [
      "🚀 Building full-stack web applications using React.js and Spring Boot",
      "🤖 Developing intelligent automation solutions for real-world problems",
      "📊 Creating data-driven systems for better decision making",
      "🎯 Contributing to open-source and learning cutting-edge technologies",
      "💡 Solving complex problems with clean, efficient code",
    ],

    journey:
      "My coding journey began in 2020 during my 10th grade when I first discovered the magic of programming. What started as curiosity quickly turned into passion. I built my first automation project using Python, and that's when I realized the true power of code - the ability to create solutions that impact lives. Since then, I've been on an exciting journey of building, learning, and growing as a developer.",

    passion:
      "I'm deeply passionate about using technology to solve real-world problems. Whether it's automating repetitive tasks, building intuitive user interfaces, or designing scalable backend systems - I love the entire process. The satisfaction of seeing my code run smoothly and knowing it's making someone's life easier is what drives me every day.",

    philosophy:
      "I believe in writing clean, maintainable code. I follow best practices, love pair programming, and am always eager to learn from code reviews. For me, programming is not just about writing code - it's about crafting elegant solutions.",

    currentFocus:
      "Currently, I'm focusing on mastering Spring Boot microservices architecture, exploring cloud technologies (AWS), and strengthening my system design knowledge. I'm also actively contributing to open-source projects.",

    goal: "I'm seeking opportunities as a Trainee Engineer where I can apply my technical skills in real-world scenarios, learn from experienced professionals, and contribute to innovative engineering solutions. My goal is to grow into a well-rounded software engineer who can architect and build scalable systems.",

    funFacts: [
      "☕ Coded over 10,000 lines while fueled by chai",
      "🐛 Debugged at 3 AM more times than I can count",
      "📚 Currently reading 'Clean Code' by Robert C. Martin",
      "🎮 Love solving LeetCode problems in free time",
      "🌱 Learning something new every single day",
    ],
  },

  skills: {
    languages: [
      {
        name: "Java",
        level: 85,
        experience: "3 years",
        projects: 5,
        icon: "☕",
      },
      {
        name: "Python",
        level: 75,
        experience: "2 years",
        projects: 3,
        icon: "🐍",
      },
      {
        name: "JavaScript",
        level: 80,
        experience: "2 years",
        projects: 4,
        icon: "⚡",
      },
      { name: "C", level: 70, experience: "2 years", projects: 2, icon: "🔧" },
      {
        name: "SQL",
        level: 75,
        experience: "1.5 years",
        projects: 3,
        icon: "🗄️",
      },
    ],

    frontend: [
      { name: "React.js", level: 80, experience: "1.5 years", icon: "⚛️" },
      { name: "HTML5", level: 90, experience: "2 years", icon: "🌐" },
      { name: "CSS3", level: 85, experience: "2 years", icon: "🎨" },
      { name: "JavaScript ES6+", level: 80, experience: "2 years", icon: "📜" },
      {
        name: "Responsive Design",
        level: 85,
        experience: "1.5 years",
        icon: "📱",
      },
    ],

    backend: [
      { name: "Spring Boot", level: 75, experience: "1 year", icon: "🍃" },
      { name: "REST APIs", level: 80, experience: "1 year", icon: "🔌" },
      { name: "Node.js", level: 65, experience: "6 months", icon: "💚" },
      { name: "Express.js", level: 65, experience: "6 months", icon: "🚂" },
    ],

    databases: [
      { name: "MySQL", level: 80, experience: "1.5 years", icon: "🐬" },
      { name: "MongoDB", level: 70, experience: "1 year", icon: "🍃" },
      { name: "Firebase", level: 75, experience: "1 year", icon: "🔥" },
    ],

    tools: [
      { name: "Git/GitHub", level: 85, icon: "🐙" },
      { name: "VS Code", level: 90, icon: "💻" },
      { name: "IntelliJ IDEA", level: 80, icon: "🧠" },
      { name: "Postman", level: 85, icon: "📬" },
      { name: "Maven", level: 70, icon: "🔨" },
      { name: "Linux", level: 70, icon: "🐧" },
    ],

    concepts: [
      { name: "Object-Oriented Programming", icon: "🎯" },
      { name: "Data Structures & Algorithms", icon: "🌲" },
      { name: "Database Management Systems", icon: "💾" },
      { name: "Operating Systems", icon: "⚙️" },
      { name: "Computer Networks", icon: "🌐" },
      { name: "RESTful API Design", icon: "🔗" },
      { name: "Software Development Life Cycle", icon: "🔄" },
      { name: "Version Control (Git)", icon: "📊" },
    ],
  },

  projects: [
    {
      id: 1,
      name: "College Admission Counselling Call Bot",
      icon: "📞",
      emoji: "🤖",
      type: "Automation & AI",
      category: "Full Stack",
      tagline: "Intelligent voice-based admission assistant",
      shortDesc: "Automated calling system for college admission counselling",

      description:
        "Designed and developed an innovative automated voice-based calling system to revolutionize how colleges connect with prospective students. The system intelligently handles admission queries, collects feedback, and manages the entire counselling process through natural voice interactions, significantly reducing manual workload.",

      problemStatement:
        "Colleges face massive challenges during admission season - thousands of calls, repetitive queries, manual scheduling, and overwhelming workload for counselling staff. This leads to missed opportunities and poor student experience.",

      solution:
        "Built an AI-powered voice bot that handles admission calls 24/7, answers common queries instantly, schedules callbacks, collects student information, and stores everything on a cloud dashboard for staff review.",

      techStack: [
        { name: "Python", icon: "🐍" },
        { name: "Twilio API", icon: "📞" },
        { name: "Firebase", icon: "🔥" },
        { name: "JavaScript", icon: "⚡" },
        { name: "HTML/CSS", icon: "🌐" },
        { name: "Speech Recognition", icon: "🎙️" },
      ],

      features: [
        {
          title: "Natural Voice Interaction",
          desc: "AI-powered voice recognition for answering admission queries in natural language",
          icon: "🎙️",
        },
        {
          title: "Cloud Dashboard",
          desc: "Real-time cloud-based storage and management of all call data with analytics",
          icon: "☁️",
        },
        {
          title: "Feedback Collection",
          desc: "Automated feedback collection system with sentiment analysis",
          icon: "📊",
        },
        {
          title: "Smart Scheduling",
          desc: "Intelligent call scheduling based on student availability and preferences",
          icon: "📅",
        },
        {
          title: "Multi-language Support",
          desc: "Handles queries in multiple Indian languages for better accessibility",
          icon: "🌏",
        },
      ],

      impact: {
        metric: "60% reduction in manual workload",
        details: [
          "Handled 500+ calls in first month",
          "95% query resolution rate",
          "Reduced response time from hours to seconds",
          "Improved student satisfaction by 40%",
        ],
      },

      challenges: [
        "Implementing accurate speech recognition for diverse Indian accents",
        "Handling multiple simultaneous calls efficiently",
        "Ensuring data privacy and security compliance",
        "Managing call quality and voice clarity",
      ],

      learnings: [
        "Mastered Twilio API integration and voice automation",
        "Learned cloud storage architecture with Firebase",
        "Gained experience in handling real-time data processing",
        "Understood importance of UX in voice-based interfaces",
      ],

      technicalHighlights: [
        "Integrated Twilio Voice API for call handling",
        "Implemented custom speech recognition algorithms",
        "Built scalable Firebase backend architecture",
        "Created responsive admin dashboard with analytics",
      ],

      github: "https://github.com/ujjwaltiwari/call-bot",
      demo: "https://call-bot-demo.netlify.app",

      status: "Completed",
      duration: "3 months",
      teamSize: "Solo Project",

      images: ["/projects/callbot-1.jpg", "/projects/callbot-2.jpg"],
    },

    {
      id: 2,
      name: "Student Feedback System",
      icon: "📝",
      emoji: "📊",
      type: "Web Application",
      category: "Full Stack",
      tagline: "Data-driven academic insights platform",
      shortDesc: "Comprehensive feedback management and analytics system",

      description:
        "Built a secure, scalable, and feature-rich web application that transforms how educational institutions collect, analyze, and act on student feedback. The platform provides powerful analytics dashboards, automated reporting, and actionable insights to improve teaching quality and academic performance.",

      problemStatement:
        "Traditional feedback systems are paper-based, time-consuming, lack anonymity, provide no analytics, and rarely lead to actionable insights. Faculty and administrators struggle to identify areas of improvement.",

      solution:
        "Developed a modern web platform where students can provide anonymous feedback easily, administrators can view real-time analytics through interactive dashboards, and automated reports help in making data-driven academic decisions.",

      techStack: [
        { name: "React.js", icon: "⚛️" },
        { name: "Spring Boot", icon: "🍃" },
        { name: "MySQL", icon: "🐬" },
        { name: "REST APIs", icon: "🔌" },
        { name: "Chart.js", icon: "📈" },
        { name: "JWT Auth", icon: "🔐" },
      ],

      features: [
        {
          title: "Secure Authentication",
          desc: "Role-based access control with JWT authentication for students, faculty, and admins",
          icon: "🔐",
        },
        {
          title: "Interactive Dashboards",
          desc: "Real-time data visualization with charts, graphs, and trend analysis",
          icon: "📊",
        },
        {
          title: "Automated Reports",
          desc: "Generate comprehensive PDF reports automatically for administrative review",
          icon: "📄",
        },
        {
          title: "Anonymous Feedback",
          desc: "Ensures complete anonymity to encourage honest feedback from students",
          icon: "🕵️",
        },
        {
          title: "Performance Metrics",
          desc: "Track faculty performance, course ratings, and improvement trends over time",
          icon: "📈",
        },
        {
          title: "Mobile Responsive",
          desc: "Fully responsive design that works seamlessly on all devices",
          icon: "📱",
        },
      ],

      impact: {
        metric: "Used by 500+ students",
        details: [
          "Deployed across 20+ courses",
          "90% student participation rate",
          "Identified key improvement areas in 85% courses",
          "Reduced feedback processing time by 70%",
        ],
      },

      challenges: [
        "Ensuring complete anonymity while preventing spam",
        "Handling large datasets efficiently with complex queries",
        "Creating intuitive and meaningful data visualizations",
        "Implementing secure authentication without compromising UX",
      ],

      learnings: [
        "Mastered full-stack development with React and Spring Boot",
        "Learned RESTful API design principles and best practices",
        "Gained expertise in database optimization and indexing",
        "Understood importance of data visualization in decision-making",
      ],

      technicalHighlights: [
        "Built RESTful APIs with Spring Boot following MVC architecture",
        "Implemented JWT-based authentication system",
        "Optimized MySQL queries for handling 10,000+ feedback records",
        "Created reusable React components with custom hooks",
        "Integrated Chart.js for dynamic data visualization",
      ],

      github: "https://github.com/ujjwaltiwari/feedback-system",
      demo: "https://feedback-system-demo.netlify.app",

      status: "Completed",
      duration: "4 months",
      teamSize: "Solo Project",

      images: ["/projects/feedback-1.jpg", "/projects/feedback-2.jpg"],
    },
  ],

  education: [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "Maharishi Markandeshwar University",
      location: "Mullana, Haryana",
      period: "2022 - Present (Expected 2026)",
      cgpa: "7.09/10.0",
      icon: "🎓",
      highlights: [
        "Specialized in Full-Stack Web Development",
        "Strong foundation in Data Structures and Algorithms",
        "Active participant in coding competitions",
        "Member of university coding club",
        "Completed multiple industry-relevant projects",
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Object-Oriented Programming",
        "Software Engineering",
        "Web Technologies",
      ],
    },
    {
      degree: "Class 12th (Intermediate)",
      institution: "Bihar Board",
      location: "Bihar",
      period: "2022",
      percentage: "73.6%",
      stream: "Science (PCM - Physics, Chemistry, Mathematics)",
      icon: "📚",
    },
    {
      degree: "Class 10th (Matriculation)",
      institution: "Bihar Board",
      location: "Bihar",
      period: "2020",
      percentage: "84.8%",
      icon: "📖",
      highlights: [
        "First exposure to programming concepts",
        "Developed interest in computer science",
      ],
    },
  ],

  experience: [
    {
      role: "Aspiring Trainee Engineer",
      company: "Quest Global",
      type: "Target Position",
      period: "Seeking Opportunity",
      location: "India",
      icon: "🎯",
      description:
        "Actively seeking a Trainee Engineer position at Quest Global to apply my technical knowledge and problem-solving skills in real-world engineering solutions while gaining valuable industry experience.",
      responsibilities: [
        "Eager to contribute to innovative engineering projects",
        "Ready to learn from experienced professionals",
        "Committed to delivering quality solutions",
        "Excited to work in a collaborative team environment",
      ],
      skills: ["Java", "Spring Boot", "React.js", "Problem Solving"],
    },
  ],

  achievements: [
    { text: "🎓 Final Year B.Tech CSE Student with 7.09 CGPA", icon: "🎓" },
    { text: "💻 Successfully completed 2+ Full-Stack Projects", icon: "💻" },
    {
      text: "🤖 Built automation solution reducing workload by 60%",
      icon: "🤖",
    },
    { text: "📊 Developed system used by 500+ students", icon: "📊" },
    {
      text: "🔧 Proficient in Java, Python, React.js, Spring Boot",
      icon: "🔧",
    },
    { text: "🌟 Strong foundation in CS fundamentals and DSA", icon: "🌟" },
    { text: "📚 Continuous learner exploring new technologies", icon: "📚" },
  ],

  certifications: [
    {
      name: "Java Programming Masterclass",
      issuer: "Udemy",
      date: "2023",
      icon: "☕",
    },
    {
      name: "React - The Complete Guide",
      issuer: "Udemy",
      date: "2023",
      icon: "⚛️",
    },
    {
      name: "Spring Boot Microservices",
      issuer: "Coursera",
      date: "2024",
      icon: "🍃",
    },
  ],

  interests: [
    { name: "Web Development", icon: "🌐" },
    { name: "Problem Solving", icon: "🧩" },
    { name: "Open Source", icon: "🔓" },
    { name: "Automation", icon: "🤖" },
    { name: "System Design", icon: "🏗️" },
    { name: "Cloud Computing", icon: "☁️" },
  ],
};

// Command descriptions for help menu
export const commandDescriptions = {
  help: "Display all available commands",
  about: "Learn more about Ujjwal - who he is, what he does, his journey",
  skills: "View technical skills with proficiency levels and experience",
  projects: "Explore detailed project showcases with tech stack and impact",
  education: "View educational background and academic achievements",
  experience: "See work experience and career aspirations",
  achievements: "Display accomplishments and certifications",
  contact: "Get contact information and social links",
  resume: "Download resume in PDF format",
  clear: "Clear the terminal screen",
  banner: "Show the welcome banner again",
  whoami: "Fun fact about Ujjwal",
  sudo: "Try your luck 😉",
  help: "Easter egg command",
  matrix: "Activate Matrix mode",
  coffee: "Need some energy?",
  joke: "Get a random programming joke",
};
