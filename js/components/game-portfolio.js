// Main Game Portfolio Component
class GamePortfolio {
  constructor() {
    this.gameStateManager = new window.GameStateManager()
    this.soundManager = new window.SoundManager(this.gameStateManager.getState().soundEnabled)
    this.currentSection = "about"
    this.konamiCode = ""
    this.darkMode = false

    this.init()
  }

  init() {
    this.setupEventListeners()
    this.renderNavigation()
    this.renderContentSections()

    // Subscribe to game state changes
    this.gameStateManager.subscribe((state) => {
      this.updateHUD(state)
      this.updateNavigation(state)
      this.soundManager.setEnabled(state.soundEnabled)
    })

    // Initial render
    this.updateHUD(this.gameStateManager.getState())
    this.updateNavigation(this.gameStateManager.getState())
  }

  setupEventListeners() {
    // Start game button
    document.getElementById("startGameBtn").addEventListener("click", () => {
      this.startGame()
    })

    // Sound toggle
    document.getElementById("soundToggle").addEventListener("click", () => {
      this.toggleSound()
    })

    // Cancel challenge
    document.getElementById("cancelChallenge").addEventListener("click", () => {
      this.hideChallenge()
    })

    // Konami code
    document.addEventListener("keydown", (e) => {
      this.handleKonamiCode(e.key)
    })

    // Modal click outside to close
    document.getElementById("challengeModal").addEventListener("click", (e) => {
      if (e.target.id === "challengeModal") {
        this.hideChallenge()
      }
    })
  }

  startGame() {
    this.gameStateManager.updateGameState({ isStarted: true })
    this.currentSection = "about"

    document.getElementById("startScreen").classList.add("hidden")
    document.getElementById("gameScreen").classList.remove("hidden")

    this.showSection("about")
    this.soundManager.playSound("start")
  }

  renderNavigation() {
    const navigationGrid = document.getElementById("navigationGrid")
    const portfolioData = window.portfolioData

    navigationGrid.innerHTML = portfolioData.sections
      .map((section) => {
        const isUnlocked = this.gameStateManager.getState().unlockedSections.includes(section.id)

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
    const portfolioData = window.portfolioData

    contentContainer.innerHTML = `
      ${this.renderAboutSection()}
      ${this.renderSkillsSection()}
      ${this.renderProjectsSection()}
      ${this.renderExperienceSection()}
      ${this.renderContactSection()}
    `

    // Add token collection listeners
    this.setupTokenCollectionListeners()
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
    const portfolioData = window.portfolioData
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
    const portfolioData = window.portfolioData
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
    const portfolioData = window.portfolioData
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
    const portfolioData = window.portfolioData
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
                  ${portfolioData.contactInfo
                    .map(
                      (contact) => `
                    <div class="contact-item">
                      <div class="contact-icon">${contact.icon}</div>
                      <div class="contact-info">
                        <p class="contact-label">${contact.label}</p>
                        <p class="contact-value">${contact.value}</p>
                      </div>
                    </div>
                  `,
                    )
                    .join("")}
                </div>
              </div>
              <div class="mission-status">
                <h3 class="mission-subtitle">Mission Status</h3>
                <div class="status-card">
                  <div class="status-icon">🚀</div>
                  <h4 class="status-title">Ready for New Challenges</h4>
                  <p class="status-desc">Available for internships, projects, and collaboration opportunities in web development, machine learning, and full-stack applications.</p>
                </div>
                <button class="download-resume-btn">🔗 Download Resume</button>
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

  handleNavigation(sectionId) {
    const gameState = this.gameStateManager.getState()

    if (gameState.unlockedSections.includes(sectionId)) {
      this.showSection(sectionId)
      this.soundManager.playSound("click")
    } else {
      const challenge = window.portfolioData.challenges.find((c) => c.unlocks === sectionId)
      if (challenge && !gameState.completedChallenges.includes(challenge.id)) {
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
    document.getElementById(`${sectionId}Section`).classList.add("active")
    document.querySelector(`[data-section="${sectionId}"]`).classList.add("active")

    this.currentSection = sectionId
  }

  showChallenge(challengeId) {
    const modal = document.getElementById("challengeModal")
    const content = document.getElementById("challengeContent")
    const gameState = this.gameStateManager.getState()

    let challengeComponent

    switch (challengeId) {
      case "skills-quiz":
        challengeComponent = window.SkillsQuiz.create({
          onComplete: () => this.completeChallenge("skills-quiz"),
          onCancel: () => this.hideChallenge(),
          playSound: (type) => this.soundManager.playSound(type),
        })
        break
      case "debug-mission":
        challengeComponent = window.DebugChallenge.create({
          onComplete: () => this.completeChallenge("debug-mission"),
          onCancel: () => this.hideChallenge(),
        })
        break
      case "logic-puzzle":
        challengeComponent = window.LogicPuzzle.create({
          onComplete: () => this.completeChallenge("logic-puzzle"),
          onCancel: () => this.hideChallenge(),
          playSound: (type) => this.soundManager.playSound(type),
        })
        break
      case "token-hunt":
        challengeComponent = window.TokenHunt.create({
          onComplete: () => this.completeChallenge("token-hunt"),
          onCancel: () => this.hideChallenge(),
          gameState: gameState,
          playSound: (type) => this.soundManager.playSound(type),
        })
        break
    }

    content.innerHTML = ""
    content.appendChild(challengeComponent)
    modal.classList.remove("hidden")
  }

  hideChallenge() {
    const modal = document.getElementById("challengeModal")
    modal.classList.add("hidden")
  }

  completeChallenge(challengeId) {
    const challenge = window.portfolioData.challenges.find((c) => c.id === challengeId)
    if (!challenge) return

    const currentState = this.gameStateManager.getState()

    // Update game state
    this.gameStateManager.updateGameState({
      xp: currentState.xp + challenge.xpReward,
      currentLevel: Math.floor((currentState.xp + challenge.xpReward) / 200) + 1,
      unlockedSections: [...currentState.unlockedSections, challenge.unlocks],
      completedChallenges: [...currentState.completedChallenges, challengeId],
      tokens: challengeId === "token-hunt" ? 3 : currentState.tokens,
    })

    this.hideChallenge()
    this.soundManager.playSound("success")

    // Show unlocked section
    setTimeout(() => {
      this.showSection(challenge.unlocks)
    }, 500)
  }

  collectToken() {
    const currentState = this.gameStateManager.getState()
    this.gameStateManager.updateGameState({
      tokens: currentState.tokens + 1,
    })
    this.soundManager.playSound("collect")
  }

  updateHUD(gameState) {
    document.getElementById("levelDisplay").textContent = `Level ${gameState.currentLevel}`
    document.getElementById("xpDisplay").textContent = gameState.xp
    document.getElementById("tokensDisplay").textContent = `${gameState.tokens} Tokens`

    const xpProgress = (gameState.xp % 200) / 2
    document.getElementById("xpProgress").style.width = `${xpProgress}%`
  }

  updateNavigation(gameState) {
    document.querySelectorAll(".nav-item").forEach((item) => {
      const sectionId = item.dataset.section
      const isUnlocked = gameState.unlockedSections.includes(sectionId)

      if (isUnlocked) {
        item.classList.remove("locked")
        item.querySelector(".nav-icon").innerHTML = "🔓"
        item.querySelector(".nav-icon").className = "nav-icon unlock-icon"
      }
    })
  }

  toggleSound() {
    const currentState = this.gameStateManager.getState()
    this.gameStateManager.updateGameState({
      soundEnabled: !currentState.soundEnabled,
    })

    const soundToggle = document.getElementById("soundToggle")
    soundToggle.textContent = currentState.soundEnabled ? "🔇" : "🔊"
  }

  handleKonamiCode(key) {
    this.konamiCode += key
    this.konamiCode = this.konamiCode.slice(-10)

    if (this.konamiCode.includes("ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba")) {
      this.toggleDarkMode()
      this.soundManager.playSound("secret")
    }
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode
    document.body.classList.toggle("dark-mode", this.darkMode)

    if (this.darkMode) {
      this.showEasterEggNotification()
    }
  }

  showEasterEggNotification() {
    const notification = document.getElementById("easterEggNotification")
    notification.classList.remove("hidden")

    setTimeout(() => {
      notification.classList.add("hidden")
    }, 3000)
  }
}

// Export for global use
window.GamePortfolio = GamePortfolio
