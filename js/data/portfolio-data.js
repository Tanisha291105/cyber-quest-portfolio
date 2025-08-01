// Portfolio Data
const portfolioData = {
  challenges: [
    {
      id: "skills-quiz",
      title: "Neural Network Access",
      description: "Answer coding questions to unlock the Skills Database",
      type: "quiz",
      difficulty: 2,
      xpReward: 150,
      unlocks: "skills",
    },
    {
      id: "debug-mission",
      title: "Bug Extermination Protocol",
      description: "Debug the corrupted code to access Project Archives",
      type: "debug",
      difficulty: 3,
      xpReward: 200,
      unlocks: "projects",
    },
    {
      id: "logic-puzzle",
      title: "Quantum Logic Gate",
      description: "Solve the sequence puzzle to unlock Experience Vault",
      type: "puzzle",
      difficulty: 2,
      xpReward: 175,
      unlocks: "experience",
    },
    {
      id: "token-hunt",
      title: "Data Fragment Collection",
      description: "Collect 3 data fragments to establish communication link",
      type: "collect",
      difficulty: 1,
      xpReward: 100,
      unlocks: "contact",
    },
  ],

  sections: [
    { id: "about", name: "Bio Scanner", icon: "🛡️", color: "from-purple-500 to-blue-500" },
    { id: "skills", name: "Skills Database", icon: "🧠", color: "from-blue-500 to-pink-500" },
    { id: "projects", name: "Project Archives", icon: "🚀", color: "from-pink-500 to-purple-500" },
    { id: "experience", name: "Experience Vault", icon: "🏆", color: "from-purple-500 to-blue-500" },
    { id: "contact", name: "Communication Hub", icon: "🎯", color: "from-blue-500 to-pink-500" },
  ],

  skillCategories: [
    {
      category: "Programming Languages",
      skills: ["PHP", "Python", "C#", "C++"],
      color: "from-blue-500 to-purple-500",
    },
    {
      category: "Web Technologies",
      skills: ["HTML", "CSS", "JavaScript", "Angular", "Node.js", "Express.js"],
      color: "from-green-500 to-blue-500",
    },
    {
      category: "Databases",
      skills: ["MongoDB", "MySQL"],
      color: "from-purple-500 to-pink-500",
    },
    {
      category: "Tools & Other",
      skills: ["Git", "GitHub", "Machine Learning", "Data Structures & Algorithms"],
      color: "from-pink-500 to-red-500",
    },
  ],

  softSkills: ["Problem-Solving", "Teamwork", "Adaptability", "Communication"],

  projects: [
    {
      title: "Intelligent Virtual Career Advisor",
      date: "Apr'25",
      description:
        "AI-powered personalized career guidance platform with dynamic recommendations and skill assessments.",
      tech: ["Python", "Django", "ML Module", "HTML", "CSS", "JavaScript", "Bootstrap5"],
      status: "Deployed",
    },
    {
      title: "Ecommerce Website for Stationery Shop",
      date: "Jan'25",
      description:
        "Full-featured online shopping platform for stationery products with comprehensive management system.",
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      status: "Live",
    },
    {
      title: "Event Booking System",
      date: "May'25",
      description: "Platform to create and book events like webinars and college fests with email notifications.",
      tech: ["Node.js", "Express", "MongoDB", "React"],
      status: "Beta",
    },
  ],

  certifications: [
    { name: "Web Application Development with ASP.NET Core", provider: "Alison", date: "March'25" },
    { name: "Networking in Google Cloud: Fundamentals", provider: "Coursera", date: "Apr'24" },
    { name: "Introduction to Structured Query Language (SQL)", provider: "Coursera", date: "Sep'23" },
  ],

  contactInfo: [
    { icon: "📧", label: "Email", value: "ranatanisha032@gmail.com", color: "text-blue-400" },
    { icon: "📱", label: "Phone", value: "+91 8200214037", color: "text-green-400" },
    { icon: "💼", label: "LinkedIn", value: "Connect on LinkedIn", color: "text-purple-400" },
  ],

  achievements: [
    {
      title: "Hackathon Finalist",
      description: "DAIICT",
      color: "from-yellow-600 to-orange-600",
    },
    {
      title: "CODEHUNT 1.0",
      description: "Top 10 Finalist",
      color: "from-blue-600 to-purple-600",
    },
  ],

  quizQuestions: [
    {
      question: "Which language is primarily used for web development?",
      options: ["Python", "JavaScript", "C++", "Java"],
      correct: 1,
    },
    {
      question: "What does API stand for?",
      options: [
        "Application Programming Interface",
        "Advanced Programming Integration",
        "Automated Program Interaction",
        "Application Process Integration",
      ],
      correct: 0,
    },
    {
      question: "Which database is NoSQL?",
      options: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
      correct: 2,
    },
  ],
}

// Export for global use
window.portfolioData = portfolioData
