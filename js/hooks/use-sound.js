// Sound Hook
class SoundManager {
  constructor(enabled = true) {
    this.enabled = enabled
    this.sounds = {}
  }

  setEnabled(enabled) {
    this.enabled = enabled
  }

  playSound(type) {
    if (!this.enabled) return

    // Simulate sound effects with console logs
    console.log(`🔊 Playing ${type} sound`)

    // In a real implementation, you would use Web Audio API or audio files
    // Example:
    // if (this.sounds[type]) {
    //   this.sounds[type].currentTime = 0
    //   this.sounds[type].play().catch(console.error)
    // }

    // Visual feedback for sound
    this.showSoundFeedback(type)
  }

  showSoundFeedback(type) {
    const feedback = document.createElement("div")
    feedback.className = "sound-feedback"
    feedback.textContent = this.getSoundEmoji(type)
    feedback.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      font-size: 24px;
      z-index: 1000;
      pointer-events: none;
      animation: soundPulse 0.5s ease-out;
    `

    document.body.appendChild(feedback)

    setTimeout(() => {
      feedback.remove()
    }, 500)
  }

  getSoundEmoji(type) {
    const emojis = {
      start: "🚀",
      click: "👆",
      correct: "✅",
      wrong: "❌",
      success: "🎉",
      collect: "⭐",
      secret: "🎊",
    }
    return emojis[type] || "🔊"
  }

  loadSound(type, url) {
    const audio = new Audio(url)
    audio.preload = "auto"
    this.sounds[type] = audio
  }
}

// Add CSS for sound feedback animation
const style = document.createElement("style")
style.textContent = `
  @keyframes soundPulse {
    0% { transform: scale(0.5); opacity: 0; }
    50% { transform: scale(1.2); opacity: 1; }
    100% { transform: scale(1); opacity: 0; }
  }
`
document.head.appendChild(style)

// Export for global use
window.SoundManager = SoundManager
