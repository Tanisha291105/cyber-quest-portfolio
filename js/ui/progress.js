// Progress Component
class Progress {
  constructor(options = {}) {
    this.value = options.value || 0
    this.className = options.className || ""
    this.id = options.id || ""
  }

  render() {
    const baseClasses = "relative h-4 w-full overflow-hidden rounded-full bg-secondary"
    const allClasses = `${baseClasses} ${this.className}`.trim()

    const progressRoot = document.createElement("div")
    progressRoot.className = allClasses

    if (this.id) {
      progressRoot.id = this.id
    }

    const progressIndicator = document.createElement("div")
    progressIndicator.className = "h-full w-full flex-1 bg-primary transition-all"
    progressIndicator.style.transform = `translateX(-${100 - (this.value || 0)}%)`

    progressRoot.appendChild(progressIndicator)

    return progressRoot
  }

  static create(options) {
    return new Progress(options).render()
  }

  updateValue(value) {
    const indicator = this.element?.querySelector(".bg-primary")
    if (indicator) {
      indicator.style.transform = `translateX(-${100 - (value || 0)}%)`
    }
  }
}

// Export for global use
window.Progress = Progress
