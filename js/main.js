// Main Application Entry Point
document.addEventListener("DOMContentLoaded", () => {
  // Initialize the game
  const gameManager = new GameManager()

  // Add some visual effects
  initVisualEffects()

  // Add responsive handling
  handleResponsiveDesign()

  // Add keyboard shortcuts
  initKeyboardShortcuts(gameManager)

  console.log("🎮 Cyber Quest Portfolio Game Initialized")
  console.log("💡 Try the Konami code: ↑↑↓↓←→←→BA")

  // Make game instance globally available for debugging
  window.gameManager = gameManager
})

function initVisualEffects() {
  // Add floating particles
  createFloatingParticles()

  // Add hover effects to interactive elements
  addHoverEffects()

  // Add entrance animations
  addEntranceAnimations()
}

function createFloatingParticles() {
  const particleCount = 20
  const body = document.body

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div")
    particle.className = "particle"
    particle.style.left = Math.random() * 100 + "%"
    particle.style.top = Math.random() * 100 + "%"
    particle.style.animationDelay = Math.random() * 3 + "s"
    particle.style.animationDuration = Math.random() * 3 + 2 + "s"
    body.appendChild(particle)
  }
}

function addHoverEffects() {
  // Add hover effects to buttons
  document.querySelectorAll("button").forEach((button) => {
    button.classList.add("interactive-hover", "interactive-click")
  })

  // Add hover effects to cards
  document.querySelectorAll(".card").forEach((card) => {
    card.classList.add("hover-glow")
  })

  // Add hover effects to nav items
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.add("hover-scale")
  })
}

function addEntranceAnimations() {
  // Add staggered entrance animations to nav items
  document.querySelectorAll(".nav-item").forEach((item, index) => {
    item.classList.add("entrance-fade", `stagger-${index + 1}`)
  })

  // Add entrance animation to content sections
  document.querySelectorAll(".content-section").forEach((section) => {
    section.classList.add("entrance-slide")
  })
}

function handleResponsiveDesign() {
  // Handle mobile navigation
  const handleResize = () => {
    const isMobile = window.innerWidth < 768

    if (isMobile) {
      document.body.classList.add("mobile")
    } else {
      document.body.classList.remove("mobile")
    }
  }

  window.addEventListener("resize", handleResize)
  handleResize() // Initial check
}

function initKeyboardShortcuts(gameManager) {
  document.addEventListener("keydown", (e) => {
    // ESC to close modal
    if (e.key === "Escape") {
      gameManager.hideChallenge()
    }

    // Number keys to navigate sections (1-5)
    if (e.key >= "1" && e.key <= "5") {
      const sectionIndex = Number.parseInt(e.key) - 1
      const sections = ["about", "skills", "projects", "experience", "contact"]
      const sectionId = sections[sectionIndex]

      if (gameManager.gameState.unlockedSections.includes(sectionId)) {
        gameManager.showSection(sectionId)
      }
    }

    // R to reset game (Ctrl+R)
    if (e.ctrlKey && e.key === "r") {
      e.preventDefault()
      if (confirm("Reset game progress?")) {
        gameManager.gameState.resetGameState()
        location.reload()
      }
    }

    // S to toggle sound (Ctrl+S)
    if (e.ctrlKey && e.key === "s") {
      e.preventDefault()
      gameManager.toggleSound()
    }
  })
}

// Utility functions
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

function throttle(func, limit) {
  let inThrottle
  return function () {
    const args = arguments

    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Performance monitoring
function initPerformanceMonitoring() {
  if ("performance" in window) {
    window.addEventListener("load", () => {
      const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart
      console.log(`⚡ Page loaded in ${loadTime}ms`)
    })
  }
}

// Error handling
window.addEventListener("error", (e) => {
  console.error("🚨 JavaScript Error:", e.error)
})

window.addEventListener("unhandledrejection", (e) => {
  console.error("🚨 Unhandled Promise Rejection:", e.reason)
})

// Initialize performance monitoring
initPerformanceMonitoring()

// Export utility functions for global use
window.debounce = debounce
window.throttle = throttle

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

// Game State Management
class GameManager {
  constructor() {
    this.gameState = {
      isStarted: false,
      currentLevel: 1,
      xp: 0,
      unlockedSections: ["about"],
      completedChallenges: [],
      tokens: 0,
      playerName: "",
      soundEnabled: true,
    }

    this.currentSection = "about"
    this.konamiCode = ""
    this.darkMode = false

    this.loadGameState()
    this.init()
  }

  init() {
    console.log("🎮 Initializing Game Manager...")

    // Wait for DOM to be fully loaded
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        this.setupEventListeners()
        this.renderContent()
      })
    } else {
      this.setupEventListeners()
      this.renderContent()
    }
  }

  setupEventListeners() {
    console.log("🔧 Setting up event listeners...")

    // Start game button
    const startBtn = document.getElementById("startGameBtn")
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        console.log("🚀 Start button clicked!")
        this.startGame()
      })
      console.log("✅ Start button listener added")
    } else {
      console.error("❌ Start button not found!")
    }

    // Sound toggle
    const soundToggle = document.getElementById("soundToggle")
    if (soundToggle) {
      soundToggle.addEventListener("click", () => {
        this.toggleSound()
      })
    }

    // Cancel challenge
    const cancelBtn = document.getElementById("cancelChallenge")
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        this.hideChallenge()
      })
    }

    // Konami code
    document.addEventListener("keydown", (e) => {
      this.handleKonamiCode(e.key)
    })

    // Modal click outside to close
    const modal = document.getElementById("challengeModal")
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target.id === "challengeModal") {
          this.hideChallenge()
        }
      })
    }
  }

  renderContent() {
    this.renderNavigation()
    this.renderContentSections()
  }

  startGame() {
    console.log("🎮 Starting game...")

    this.gameState.isStarted = true
    this.currentSection = "about"

    const startScreen = document.getElementById("startScreen")
    const gameScreen = document.getElementById("gameScreen")

    if (startScreen && gameScreen) {
      startScreen.classList.add("hidden")
      gameScreen.classList.remove("hidden")

      this.showSection("about")
      this.updateHUD()
      this.saveGameState()
      this.playSound("start")

      console.log("✅ Game started successfully!")
    } else {
      console.error("❌ Could not find start or game screen elements")
    }
  }

  renderNavigation() {
    const navigationGrid = document.getElementById("navigationGrid")
    if (!navigationGrid) return

    navigationGrid.innerHTML = portfolioData.sections
      .map((section) => {
        const isUnlocked = this.gameState.unlockedSections.includes(section.id)

        return `
        <div class="nav-item ${isUnlocked ? "" : "locked"}" data-section="${section.id}">
          <div class="nav-icon ${isUnlocked ? "unlock-icon" : "lock-icon"}">
            ${isUnlocked ? "🔓" : "🔒"}
          </div>
          <div class="section-icon">${section.icon}</div>
          <span class="nav-label">${section.name}</span>
        </div>
      `
      })
      .join("")

    // Add click listeners
    navigationGrid.addEventListener("click", (e) => {
      const navItem = e.target.closest(".nav-item")
      if (navItem) {
        const sectionId = navItem.dataset.section
        this.handleNavigation(sectionId)
      }
    })
  }

  renderContentSections() {
    const contentContainer = document.getElementById("contentContainer")
    if (!contentContainer) return

    contentContainer.innerHTML = `
      ${this.renderAboutSection()}
      ${this.renderSkillsSection()}
      ${this.renderProjectsSection()}
      ${this.renderExperienceSection()}
      ${this.renderContactSection()}
    `

    // Add token collection listeners
    this.setupTokenCollectionListeners()

    // Add contact listeners
    this.setupContactListeners()
  }

  renderAboutSection() {
    return `
      <div id="aboutSection" class="content-section active">
        <div class="card">
          <div class="card-header">
            <h2 class="section-title">Bio Scanner - Tanisha Rana</h2>
          </div>
          <div class="card-content">
            <div class="bio-grid">
              <div class="bio-column">
                <h3 class="bio-subtitle">Personal Data</h3>
                <div class="bio-info">
                  <p><strong>Specialization:</strong> Information Technology</p>
                  <p><strong>Current Status:</strong> Student & Developer</p>
                  <p><strong>Location:</strong> India</p>
                  <p><strong>Mission:</strong> Building innovative tech solutions</p>
                </div>
              </div>
              <div class="bio-column">
                <h3 class="bio-subtitle">Academic Records</h3>
                <div class="academic-records">
                  <div class="record-item">
                    <div class="record-header">
                      <span>IT Degree (Current)</span>
                      <span class="badge green">CGPA: 9.21</span>
                    </div>
                    <p class="record-school">Madhuben and Bhanubhai Patel Institute</p>
                  </div>
                  <div class="record-item">
                    <div class="record-header">
                      <span>Class XII</span>
                      <span class="badge blue">77.53%</span>
                    </div>
                    <p class="record-school">Saraswati Shishukunj, Borsad</p>
                  </div>
                  <div class="record-item">
                    <div class="record-header">
                      <span>Class X</span>
                      <span class="badge purple">79.16%</span>
                    </div>
                    <p class="record-school">Sardar Patel Vinay Mandir, Borsad</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="quote-section">
              <p>"Passionate about creating innovative solutions through code and turning complex problems into elegant digital experiences."</p>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderSkillsSection() {
    return `
      <div id="skillsSection" class="content-section">
        <div class="card">
          <div class="card-header">
            <h2 class="section-title">Skills Database - Neural Network Activated</h2>
          </div>
          <div class="card-content">
            <div class="skills-grid">
              ${portfolioData.skillCategories
                .map(
                  (category) => `
                <div class="skill-category">
                  <h3 class="skill-category-title">${category.category}</h3>
                  <div class="skill-tags">
                    ${category.skills
                      .map(
                        (skill) => `
                      <span class="skill-tag">${skill}</span>
                    `,
                      )
                      .join("")}
                  </div>
                </div>
              `,
                )
                .join("")}
            </div>
            <div class="soft-skills">
              <h3 class="soft-skills-title">Soft Skills Matrix</h3>
              <div class="soft-skill-tags">
                ${portfolioData.softSkills
                  .map(
                    (skill) => `
                  <span class="soft-skill-tag">${skill}</span>
                `,
                  )
                  .join("")}
              </div>
            </div>
            <div class="token-collect" id="skillsToken">
              <button class="collect-token-btn" data-token="skills">⭐ Collect Data Fragment</button>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderProjectsSection() {
    return `
      <div id="projectsSection" class="content-section">
        <div class="card">
          <div class="card-header">
            <h2 class="section-title">Project Archives - Access Granted</h2>
          </div>
          <div class="card-content">
            <div class="projects-list">
              ${portfolioData.projects
                .map(
                  (project) => `
                <div class="project-item">
                  <div class="project-header">
                    <h3 class="project-title">${project.title}</h3>
                    <span class="badge ${project.status === "Deployed" ? "green" : project.status === "Live" ? "blue" : "yellow"}">${project.status}</span>
                  </div>
                  <p class="project-description">${project.description}</p>
                  <div class="project-tech">
                    ${project.tech.map((tech) => `<span class="tech-tag">${tech}</span>`).join("")}
                  </div>
                  <div class="project-date">📅 ${project.date}</div>
                </div>
              `,
                )
                .join("")}
            </div>
            <div class="token-collect" id="projectsToken">
              <button class="collect-token-btn" data-token="projects">⭐ Collect Data Fragment</button>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderExperienceSection() {
    return `
      <div id="experienceSection" class="content-section">
        <div class="card">
          <div class="card-header">
            <h2 class="section-title">Experience Vault - Quantum Lock Disabled</h2>
          </div>
          <div class="card-content">
            <div class="experience-item">
              <div class="experience-header">
                <div class="experience-info">
                  <h3 class="experience-title">T&P Coordinator</h3>
                  <p class="experience-company">Training & Placement Department</p>
                </div>
                <span class="badge purple">Jan'25 - Present</span>
              </div>
              <ul class="experience-duties">
                <li>🎯 Organized aptitude training and interview preparation sessions</li>
                <li>🎯 Maintained placement records and collaborated with departments</li>
                <li>🎯 Bridge between students and recruiters for coordination</li>
              </ul>
            </div>

            <div class="certifications">
              <h3 class="certifications-title">Certifications Unlocked</h3>
              <div class="cert-list">
                ${portfolioData.certifications
                  .map(
                    (cert) => `
                  <div class="cert-item">
                    <div class="cert-info">
                      <h4 class="cert-name">${cert.name}</h4>
                      <p class="cert-provider">${cert.provider}</p>
                    </div>
                    <span class="badge blue">${cert.date}</span>
                  </div>
                `,
                  )
                  .join("")}
              </div>
            </div>

            <div class="achievements">
              <h3 class="achievements-title">Achievement Badges</h3>
              <div class="achievement-grid">
                ${portfolioData.achievements
                  .map(
                    (achievement) => `
                  <div class="achievement-item">
                    <div class="achievement-icon">🏆</div>
                    <h4 class="achievement-name">${achievement.title}</h4>
                    <p class="achievement-desc">${achievement.description}</p>
                  </div>
                `,
                  )
                  .join("")}
              </div>
            </div>
            <div class="token-collect" id="experienceToken">
              <button class="collect-token-btn" data-token="experience">⭐ Collect Data Fragment</button>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderContactSection() {
    return `
    <div id="contactSection" class="content-section">
      <div class="card">
        <div class="card-header">
          <h2 class="section-title">Communication Hub - Link Established</h2>
        </div>
        <div class="card-content">
          <div class="contact-grid">
            <div class="contact-channels">
              <h3 class="contact-subtitle">Direct Channels</h3>
              <div class="contact-list">
                <div class="contact-item" id="emailContact">
                  <div class="contact-icon">📧</div>
                  <div class="contact-info">
                    <p class="contact-label">Email</p>
                    <p class="contact-value">ranatanisha032@gmail.com</p>
                  </div>
                  <div class="contact-action">🔗</div>
                </div>
                <div class="contact-item" id="phoneContact">
                  <div class="contact-icon">📱</div>
                  <div class="contact-info">
                    <p class="contact-label">Phone</p>
                    <p class="contact-value">+91 8200214037</p>
                  </div>
                  <div class="contact-action">🔗</div>
                </div>
                <div class="contact-item" id="linkedinContact">
                  <div class="contact-icon">💼</div>
                  <div class="contact-info">
                    <p class="contact-label">LinkedIn</p>
                    <p class="contact-value">Connect on LinkedIn</p>
                  </div>
                  <div class="contact-action">🔗</div>
                </div>
              </div>
            </div>
            <div class="mission-status">
              <h3 class="mission-subtitle">Mission Status</h3>
              <div class="status-card">
                <div class="status-icon">🚀</div>
                <h4 class="status-title">Ready for New Challenges</h4>
                <p class="status-desc">Available for internships, projects, and collaboration opportunities in web development, machine learning, and full-stack applications.</p>
              </div>
              <button class="download-resume-btn" id="downloadResumeBtn">📄 Download Resume</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
  }

  setupTokenCollectionListeners() {
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("collect-token-btn")) {
        this.collectToken()
        e.target.style.display = "none"
      }
    })
  }

  setupContactListeners() {
    // Email contact
    document.getElementById("emailContact")?.addEventListener("click", () => {
      const subject = encodeURIComponent("Opportunity Discussion - Tanisha Rana")
      const body = encodeURIComponent(
        "Hi Tanisha,\n\nI came across your portfolio and would like to discuss potential opportunities.\n\nBest regards,",
      )
      window.open(`mailto:ranatanisha032@gmail.com?subject=${subject}&body=${body}`, "_blank")
      this.playSound("click")
    })

    // Phone contact
    document.getElementById("phoneContact")?.addEventListener("click", () => {
      window.open("tel:+918200214037", "_self")
      this.playSound("click")
    })

    // LinkedIn contact
    document.getElementById("linkedinContact")?.addEventListener("click", () => {
      // Replace with actual LinkedIn profile URL
      window.open("https://www.linkedin.com/in/tanisha-rana-profile", "_blank")
      this.playSound("click")
    })

    // Download resume
    document.getElementById("downloadResumeBtn")?.addEventListener("click", () => {
      this.downloadResume()
    })
  }

  downloadResume() {
    // Create resume content
    const resumeContent = this.generateResumeHTML()

    // Create a new window for printing/saving
    const printWindow = window.open("", "_blank")
    printWindow.document.write(resumeContent)
    printWindow.document.close()

    // Trigger print dialog (user can save as PDF)
    setTimeout(() => {
      printWindow.print()
    }, 500)

    this.playSound("success")
  }

  generateResumeHTML() {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Tanisha Rana - Resume</title>
          <style>
              * {
                  margin: 0;
                  padding: 0;
                  box-sizing: border-box;
              }
              
              body {
                  font-family: 'Arial', sans-serif;
                  line-height: 1.6;
                  color: #333;
                  max-width: 800px;
                  margin: 0 auto;
                  padding: 20px;
                  background: white;
              }
              
              .header {
                  text-align: center;
                  margin-bottom: 30px;
                  border-bottom: 2px solid #2563eb;
                  padding-bottom: 20px;
              }
              
              .name {
                  font-size: 2.5rem;
                  font-weight: bold;
                  color: #1e40af;
                  margin-bottom: 10px;
              }
              
              .contact-info {
                  font-size: 0.9rem;
                  color: #666;
              }
              
              .section {
                  margin-bottom: 25px;
              }
              
              .section-title {
                  font-size: 1.3rem;
                  font-weight: bold;
                  color: #1e40af;
                  border-bottom: 1px solid #e5e7eb;
                  padding-bottom: 5px;
                  margin-bottom: 15px;
              }
              
              .education-item, .project-item, .cert-item {
                  margin-bottom: 15px;
              }
              
              .item-header {
                  display: flex;
                  justify-content: space-between;
                  align-items: flex-start;
                  margin-bottom: 5px;
              }
              
              .item-title {
                  font-weight: bold;
                  color: #374151;
              }
              
              .item-date {
                  color: #6b7280;
                  font-size: 0.9rem;
              }
              
              .item-subtitle {
                  color: #6b7280;
                  font-size: 0.9rem;
                  margin-bottom: 5px;
              }
              
              .skills-grid {
                  display: grid;
                  grid-template-columns: repeat(2, 1fr);
                  gap: 15px;
              }
              
              .skill-category {
                  margin-bottom: 10px;
              }
              
              .skill-category-title {
                  font-weight: bold;
                  color: #374151;
                  margin-bottom: 5px;
              }
              
              .skills-list {
                  color: #6b7280;
              }
              
              .project-tech {
                  color: #6b7280;
                  font-size: 0.9rem;
                  margin-top: 5px;
              }
              
              .experience-duties {
                  list-style: none;
                  padding-left: 0;
              }
              
              .experience-duties li {
                  margin-bottom: 3px;
                  padding-left: 15px;
                  position: relative;
              }
              
              .experience-duties li:before {
                  content: "•";
                  color: #2563eb;
                  font-weight: bold;
                  position: absolute;
                  left: 0;
              }
              
              @media print {
                  body {
                      padding: 0;
                      font-size: 12px;
                  }
                  
                  .name {
                      font-size: 2rem;
                  }
                  
                  .section-title {
                      font-size: 1.1rem;
                  }
              }
          </style>
      </head>
      <body>
          <div class="header">
              <h1 class="name">TANISHA RANA</h1>
              <div class="contact-info">
                  ranatanisha032@gmail.com | +91 8200214037 | LinkedIn Profile
              </div>
          </div>

          <div class="section">
              <h2 class="section-title">Education</h2>
              <div class="education-item">
                  <div class="item-header">
                      <div>
                          <div class="item-title">Madhuben and Bhanubhai Patel Institute of Technology, India</div>
                          <div class="item-subtitle">Course: Information Technology(IT) | CGPA: 9.21</div>
                      </div>
                      <div class="item-date">2022 - Present</div>
                  </div>
              </div>
              <div class="education-item">
                  <div class="item-header">
                      <div>
                          <div class="item-title">Saraswati Shishukunj, Borsad</div>
                          <div class="item-subtitle">GSEB(CLASS XII) | 77.53%</div>
                      </div>
                      <div class="item-date">2021 - 2022</div>
                  </div>
              </div>
              <div class="education-item">
                  <div class="item-header">
                      <div>
                          <div class="item-title">Sardar Patel Vinay Mandir, Borsad</div>
                          <div class="item-subtitle">GSHSEB (Class X) | 79.16%</div>
                      </div>
                      <div class="item-date">2019 - 2020</div>
                  </div>
              </div>
          </div>

          <div class="section">
              <h2 class="section-title">Technical Skills</h2>
              <div class="skills-grid">
                  <div class="skill-category">
                      <div class="skill-category-title">Programming Languages:</div>
                      <div class="skills-list">PHP, Python, C#, C++</div>
                  </div>
                  <div class="skill-category">
                      <div class="skill-category-title">Web Technologies:</div>
                      <div class="skills-list">HTML, CSS, JavaScript, Angular, Node.js, Express.js</div>
                  </div>
                  <div class="skill-category">
                      <div class="skill-category-title">Databases:</div>
                      <div class="skills-list">MongoDB, MySQL</div>
                  </div>
                  <div class="skill-category">
                      <div class="skill-category-title">Tools & Other:</div>
                      <div class="skills-list">Git, GitHub, Machine Learning, Data Structures & Algorithms</div>
                  </div>
              </div>
          </div>

          <div class="section">
              <h2 class="section-title">Soft Skills</h2>
              <div class="skills-list">Problem-Solving | Teamwork | Adaptability | Communication</div>
          </div>

          <div class="section">
              <h2 class="section-title">Projects</h2>
              <div class="project-item">
                  <div class="item-header">
                      <div class="item-title">Intelligent Virtual Career Advisor</div>
                      <div class="item-date">Apr'25</div>
                  </div>
                  <div class="item-subtitle">AI-powered personalized career guidance platform.</div>
                  <div class="project-tech">Tech Stack: Python, Django, ML Module, HTML, CSS, JavaScript, Bootstrap5</div>
                  <div>Provides role-based access where users receive dynamic career recommendations, resume tips, job market insights, and skill assessments based on real-time data analysis.</div>
              </div>
              <div class="project-item">
                  <div class="item-header">
                      <div class="item-title">Ecommerce Website for Stationery Shop</div>
                      <div class="item-date">Jan'25</div>
                  </div>
                  <div class="item-subtitle">Full-featured online shopping platform for stationery products.</div>
                  <div class="project-tech">Tech Stack: HTML, CSS, JavaScript, PHP, MySQL</div>
                  <div>Features include user and seller dashboards, product listings, shopping cart, order management, admin panel with product/user/message control, and secure login/logout authentication.</div>
              </div>
              <div class="project-item">
                  <div class="item-header">
                      <div class="item-title">Event Booking System</div>
                      <div class="item-date">May'25</div>
                  </div>
                  <div class="item-subtitle">To create and book events like webinar, college fests</div>
                  <div class="project-tech">Tech Stack: Node.js, Express, MongoDB, React</div>
                  <div>Features include user login, registration, Create/Manage events and provide book seats and get email</div>
              </div>
          </div>

          <div class="section">
              <h2 class="section-title">Certifications</h2>
              <div class="cert-item">
                  <div class="item-header">
                      <div class="item-title">Web Application Development with ASP.NET Core</div>
                      <div class="item-date">March'25</div>
                  </div>
                  <div class="item-subtitle">Alison</div>
              </div>
              <div class="cert-item">
                  <div class="item-header">
                      <div class="item-title">Networking in Google Cloud: Fundamentals</div>
                      <div class="item-date">Apr'24</div>
                  </div>
                  <div class="item-subtitle">Coursera</div>
              </div>
              <div class="cert-item">
                  <div class="item-header">
                      <div class="item-title">Introduction to Structured Query Language (SQL)</div>
                      <div class="item-date">Sep'23</div>
                  </div>
                  <div class="item-subtitle">Coursera</div>
              </div>
          </div>

          <div class="section">
              <h2 class="section-title">Positions of Responsibility</h2>
              <div class="education-item">
                  <div class="item-header">
                      <div class="item-title">T&P Coordinator</div>
                      <div class="item-date">Jan'25 - Present</div>
                  </div>
                  <ul class="experience-duties">
                      <li>Organized aptitude training, group discussion rounds, and interview preparation sessions to boost student readiness.</li>
                      <li>Maintained placement records and collaborated with departments to align student skillsets with industry demands.</li>
                      <li>Acted as a bridge between students and recruiters, ensuring smooth communication and coordination.</li>
                  </ul>
              </div>
          </div>

          <div class="section">
              <h2 class="section-title">Academic and Extracurricular Achievements</h2>
              <ul class="experience-duties">
                  <li>Finalist in Hackathon(DAIICT)</li>
                  <li>Finalist(Top 10) in CODEHUNT 1.0 – a competitive coding contest.</li>
              </ul>
          </div>
      </body>
      </html>
    `
  }

  handleNavigation(sectionId) {
    if (this.gameState.unlockedSections.includes(sectionId)) {
      this.showSection(sectionId)
      this.playSound("click")
    } else {
      const challenge = portfolioData.challenges.find((c) => c.unlocks === sectionId)
      if (challenge && !this.gameState.completedChallenges.includes(challenge.id)) {
        this.showChallenge(challenge.id)
      }
    }
  }

  showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll(".content-section").forEach((section) => {
      section.classList.remove("active")
    })

    // Remove active class from nav items
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.remove("active")
    })

    // Show selected section
    const targetSection = document.getElementById(`${sectionId}Section`)
    const targetNav = document.querySelector(`[data-section="${sectionId}"]`)

    if (targetSection) targetSection.classList.add("active")
    if (targetNav) targetNav.classList.add("active")

    this.currentSection = sectionId
  }

  showChallenge(challengeId) {
    const modal = document.getElementById("challengeModal")
    const content = document.getElementById("challengeContent")

    let challengeHTML = ""

    switch (challengeId) {
      case "skills-quiz":
        challengeHTML = this.createSkillsQuiz()
        break
      case "debug-mission":
        challengeHTML = this.createDebugChallenge()
        break
      case "logic-puzzle":
        challengeHTML = this.createLogicPuzzle()
        break
      case "token-hunt":
        challengeHTML = this.createTokenHunt()
        break
    }

    content.innerHTML = challengeHTML
    modal.classList.remove("hidden")

    // Setup challenge-specific listeners
    this.setupChallengeListeners(challengeId)
  }

  createSkillsQuiz() {
    return `
      <div class="challenge-card">
        <div class="challenge-header">
          <h3 class="challenge-title">Neural Network Access - Question <span id="questionNumber">1</span>/3</h3>
        </div>
        <div class="challenge-content">
          <div id="quizContent">
            <p class="question-text" id="questionText"></p>
            <div class="options-grid" id="optionsGrid"></div>
            <div class="hint-text">
              Score: <span id="quizScore">0</span>/<span id="quizProgress">1</span>
            </div>
          </div>
        </div>
      </div>
    `
  }

  createDebugChallenge() {
    const buggyCode = `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price;
  }
  return total;
}`

    return `
      <div class="challenge-card">
        <div class="challenge-header">
          <h3 class="challenge-title">Bug Extermination Protocol</h3>
        </div>
        <div class="challenge-content">
          <p>Find and fix the bug in this code:</p>
          <pre class="code-block" id="codeBlock">${buggyCode}</pre>
          <div class="challenge-actions">
            <button class="action-btn success" id="fixBugBtn">Fix: Change &lt;= to &lt;</button>
            <button class="action-btn primary" id="submitFixBtn" disabled>Submit Fix</button>
          </div>
          <div id="successMessage" class="success-message hidden">
            ✅ Bug fixed! The loop was going out of bounds.
          </div>
        </div>
      </div>
    `
  }

  createLogicPuzzle() {
    return `
      <div class="challenge-card">
        <div class="challenge-header">
          <h3 class="challenge-title">Quantum Logic Gate</h3>
        </div>
        <div class="challenge-content">
          <p>Complete the sequence:</p>
          <div class="sequence-display">
            <span class="sequence-number">2</span>
            <span class="sequence-number">4</span>
            <span class="sequence-number">8</span>
            <span class="sequence-number">16</span>
            <span class="sequence-arrow">→</span>
            <input type="number" class="sequence-input" id="sequenceAnswer" placeholder="?">
          </div>
          <div class="challenge-actions">
            <button class="action-btn primary" id="submitSequenceBtn">Submit Answer</button>
          </div>
          <p class="hint-text">Hint: Each number is double the previous one</p>
        </div>
      </div>
    `
  }

  createTokenHunt() {
    return `
      <div class="challenge-card">
        <div class="challenge-header">
          <h3 class="challenge-title">Data Fragment Collection</h3>
        </div>
        <div class="challenge-content">
          <p>Collect 3 data fragments from other unlocked sections to establish communication link.</p>
          <div class="token-hunt-list">
            <div class="token-item">
              <span>Hidden in the Skills Database</span>
              <span class="token-found">Tokens Found: ${this.gameState.tokens}/3</span>
            </div>
          </div>
          <div class="token-progress">
            <button class="action-btn primary" id="completeTokenHunt">Complete Challenge</button>
          </div>
        </div>
      </div>
    `
  }

  setupChallengeListeners(challengeId) {
    switch (challengeId) {
      case "skills-quiz":
        this.setupQuizListeners()
        break
      case "debug-mission":
        this.setupDebugListeners()
        break
      case "logic-puzzle":
        this.setupPuzzleListeners()
        break
      case "token-hunt":
        this.setupTokenHuntListeners()
        break
    }
  }

  setupQuizListeners() {
    let currentQuestion = 0
    let score = 0
    const questions = portfolioData.quizQuestions

    const displayQuestion = () => {
      const question = questions[currentQuestion]
      document.getElementById("questionNumber").textContent = currentQuestion + 1
      document.getElementById("questionText").textContent = question.question
      document.getElementById("quizScore").textContent = score
      document.getElementById("quizProgress").textContent = currentQuestion + 1

      const optionsGrid = document.getElementById("optionsGrid")
      optionsGrid.innerHTML = question.options
        .map((option, index) => `<button class="option-btn" data-index="${index}">${option}</button>`)
        .join("")
    }

    displayQuestion()

    document.getElementById("optionsGrid").addEventListener("click", (e) => {
      if (e.target.classList.contains("option-btn")) {
        const answerIndex = Number.parseInt(e.target.dataset.index)
        const question = questions[currentQuestion]

        if (answerIndex === question.correct) {
          score++
          this.playSound("correct")
        } else {
          this.playSound("wrong")
        }

        if (currentQuestion < questions.length - 1) {
          currentQuestion++
          setTimeout(() => displayQuestion(), 500)
        } else {
          setTimeout(() => {
            if (score >= 2) {
              this.completeChallenge("skills-quiz")
            } else {
              this.hideChallenge()
            }
          }, 500)
        }
      }
    })
  }

  setupDebugListeners() {
    let fixed = false
    const fixedCode = `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`

    document.getElementById("fixBugBtn").addEventListener("click", () => {
      fixed = true
      document.getElementById("codeBlock").textContent = fixedCode
      document.getElementById("submitFixBtn").disabled = false
      document.getElementById("successMessage").classList.remove("hidden")
    })

    document.getElementById("submitFixBtn").addEventListener("click", () => {
      if (fixed) {
        this.completeChallenge("debug-mission")
      }
    })
  }

  setupPuzzleListeners() {
    document.getElementById("submitSequenceBtn").addEventListener("click", () => {
      const answer = document.getElementById("sequenceAnswer").value
      if (answer === "32") {
        this.completeChallenge("logic-puzzle")
      } else {
        this.playSound("wrong")
      }
    })
  }

  setupTokenHuntListeners() {
    document.getElementById("completeTokenHunt").addEventListener("click", () => {
      this.completeChallenge("token-hunt")
    })
  }

  completeChallenge(challengeId) {
    const challenge = portfolioData.challenges.find((c) => c.id === challengeId)

    if (challenge) {
      this.gameState.xp += challenge.xpReward
      this.gameState.unlockedSections.push(challenge.unlocks)
      this.gameState.completedChallenges.push(challengeId)

      if (challengeId === "token-hunt") {
        this.gameState.tokens = 3
      }

      this.hideChallenge()
      this.renderNavigation()
      this.renderContentSections()
      this.updateHUD()
      this.saveGameState()
      this.playSound("success")
    }
  }

  hideChallenge() {
    const modal = document.getElementById("challengeModal")
    modal.classList.add("hidden")
  }

  handleKonamiCode(key) {
    this.konamiCode += key

    if (this.konamiCode.includes("ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba")) {
      this.darkMode = !this.darkMode
      document.body.classList.toggle("dark-mode", this.darkMode)
      this.konamiCode = ""
      this.playSound("secret")
    }
  }

  collectToken() {
    if (this.gameState.tokens < 3) {
      this.gameState.tokens++
      this.updateHUD()
      this.saveGameState()
      this.playSound("collect")
    }
  }

  toggleSound() {
    this.gameState.soundEnabled = !this.gameState.soundEnabled
    this.updateHUD()
    this.saveGameState()
  }

  playSound(sound) {
    if (!this.gameState.soundEnabled) return

    let audioFile = ""

    switch (sound) {
      case "start":
        audioFile = "sounds/start.mp3"
        break
      case "click":
        audioFile = "sounds/click.mp3"
        break
      case "collect":
        audioFile = "sounds/collect.mp3"
        break
      case "correct":
        audioFile = "sounds/correct.mp3"
        break
      case "wrong":
        audioFile = "sounds/wrong.mp3"
        break
      case "success":
        audioFile = "sounds/success.mp3"
        break
      case "secret":
        audioFile = "sounds/secret.mp3"
        break
    }

    const audio = new Audio(audioFile)
    audio.play()
  }

  updateHUD() {
    // Update sound toggle icon
    const soundToggle = document.getElementById("soundToggle")
    if (soundToggle) {
      soundToggle.textContent = this.gameState.soundEnabled ? "🔊" : "🔇"
    }
  }

  saveGameState() {
    localStorage.setItem("gameState", JSON.stringify(this.gameState))
  }

  loadGameState() {
    const storedState = localStorage.getItem("gameState")
    if (storedState) {
      this.gameState = JSON.parse(storedState)
    }
  }
}
