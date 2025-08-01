// Badge Component
class Badge {
  constructor(options = {}) {
    this.variant = options.variant || "default"
    this.className = options.className || ""
    this.children = options.children || ""
  }

  getVariantClasses() {
    const variants = {
      default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
      secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
      destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
      outline: "text-foreground",
    }
    return variants[this.variant] || variants.default
  }

  render() {
    const baseClasses =
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
    const variantClasses = this.getVariantClasses()
    const allClasses = `${baseClasses} ${variantClasses} ${this.className}`.trim()

    const badge = document.createElement("div")
    badge.className = allClasses
    badge.innerHTML = this.children

    return badge
  }

  static create(options) {
    return new Badge(options).render()
  }
}

// Export for global use
window.Badge = Badge
