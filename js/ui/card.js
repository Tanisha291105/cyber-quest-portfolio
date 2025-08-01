// Card Components
class Card {
  constructor(options = {}) {
    this.className = options.className || ""
    this.children = options.children || ""
    this.id = options.id || ""
  }

  render() {
    const baseClasses = "rounded-lg border bg-card text-card-foreground shadow-sm"
    const allClasses = `${baseClasses} ${this.className}`.trim()

    const card = document.createElement("div")
    card.className = allClasses

    if (this.id) {
      card.id = this.id
    }

    if (typeof this.children === "string") {
      card.innerHTML = this.children
    } else if (this.children instanceof HTMLElement) {
      card.appendChild(this.children)
    } else if (Array.isArray(this.children)) {
      this.children.forEach((child) => {
        if (typeof child === "string") {
          card.innerHTML += child
        } else if (child instanceof HTMLElement) {
          card.appendChild(child)
        }
      })
    }

    return card
  }

  static create(options) {
    return new Card(options).render()
  }
}

class CardHeader {
  constructor(options = {}) {
    this.className = options.className || ""
    this.children = options.children || ""
  }

  render() {
    const baseClasses = "flex flex-col space-y-1.5 p-6"
    const allClasses = `${baseClasses} ${this.className}`.trim()

    const header = document.createElement("div")
    header.className = allClasses

    if (typeof this.children === "string") {
      header.innerHTML = this.children
    } else if (this.children instanceof HTMLElement) {
      header.appendChild(this.children)
    }

    return header
  }

  static create(options) {
    return new CardHeader(options).render()
  }
}

class CardTitle {
  constructor(options = {}) {
    this.className = options.className || ""
    this.children = options.children || ""
  }

  render() {
    const baseClasses = "text-2xl font-semibold leading-none tracking-tight"
    const allClasses = `${baseClasses} ${this.className}`.trim()

    const title = document.createElement("h3")
    title.className = allClasses
    title.innerHTML = this.children

    return title
  }

  static create(options) {
    return new CardTitle(options).render()
  }
}

class CardDescription {
  constructor(options = {}) {
    this.className = options.className || ""
    this.children = options.children || ""
  }

  render() {
    const baseClasses = "text-sm text-muted-foreground"
    const allClasses = `${baseClasses} ${this.className}`.trim()

    const description = document.createElement("p")
    description.className = allClasses
    description.innerHTML = this.children

    return description
  }

  static create(options) {
    return new CardDescription(options).render()
  }
}

class CardContent {
  constructor(options = {}) {
    this.className = options.className || ""
    this.children = options.children || ""
  }

  render() {
    const baseClasses = "p-6 pt-0"
    const allClasses = `${baseClasses} ${this.className}`.trim()

    const content = document.createElement("div")
    content.className = allClasses

    if (typeof this.children === "string") {
      content.innerHTML = this.children
    } else if (this.children instanceof HTMLElement) {
      content.appendChild(this.children)
    } else if (Array.isArray(this.children)) {
      this.children.forEach((child) => {
        if (typeof child === "string") {
          content.innerHTML += child
        } else if (child instanceof HTMLElement) {
          content.appendChild(child)
        }
      })
    }

    return content
  }

  static create(options) {
    return new CardContent(options).render()
  }
}

class CardFooter {
  constructor(options = {}) {
    this.className = options.className || ""
    this.children = options.children || ""
  }

  render() {
    const baseClasses = "flex items-center p-6 pt-0"
    const allClasses = `${baseClasses} ${this.className}`.trim()

    const footer = document.createElement("div")
    footer.className = allClasses

    if (typeof this.children === "string") {
      footer.innerHTML = this.children
    } else if (this.children instanceof HTMLElement) {
      footer.appendChild(this.children)
    }

    return footer
  }

  static create(options) {
    return new CardFooter(options).render()
  }
}

// Export for global use
window.Card = Card
window.CardHeader = CardHeader
window.CardTitle = CardTitle
window.CardDescription = CardDescription
window.CardContent = CardContent
window.CardFooter = CardFooter
