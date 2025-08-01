// Game State Hook
class GameStateManager {
  constructor() {
    this.initialGameState = {
      isStarted: false,
      currentLevel: 1,
      xp: 0,
      unlockedSections: ["about"],
      completedChallenges: [],
      tokens: 0,
      playerName: "",
      soundEnabled: true,
    }

    this.gameState = { ...this.initialGameState }
    this.listeners = []

    this.loadGameState()
  }

  // Subscribe to state changes
  subscribe(listener) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  // Notify all listeners of state changes
  notify() {
    this.listeners.forEach((listener) => listener(this.gameState))
  }

  // Update game state
  updateGameState(updates) {
    this.gameState = { ...this.gameState, ...updates }
    this.saveGameState()
    this.notify()
  }

  // Reset game state
  resetGameState() {
    this.gameState = { ...this.initialGameState }
    localStorage.removeItem("tanisha-portfolio-game")
    this.notify()
  }

  // Load game state from localStorage
  loadGameState() {
    const saved = localStorage.getItem("tanisha-portfolio-game")
    if (saved) {
      try {
        const savedState = JSON.parse(saved)
        this.gameState = { ...this.initialGameState, ...savedState }
        this.notify()
      } catch (error) {
        console.error("Failed to load game state:", error)
      }
    }
  }

  // Save game state to localStorage
  saveGameState() {
    if (this.gameState.isStarted) {
      localStorage.setItem("tanisha-portfolio-game", JSON.stringify(this.gameState))
    }
  }

  // Get current state
  getState() {
    return this.gameState
  }
}

// Export for global use
window.GameStateManager = GameStateManager
