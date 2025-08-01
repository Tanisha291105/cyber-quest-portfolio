import { CardContent } from "@/components/ui/card"
import { CardTitle } from "@/components/ui/card"
import { CardHeader } from "@/components/ui/card"
import { Card } from "@/components/ui/card"
// Token Hunt Challenge Component
class TokenHunt {
  constructor(options = {}) {
    this.onComplete = options.onComplete || (() => {})
    this.onCancel = options.onCancel || (() => {})
    this.gameState = options.gameState || { tokens: 0, unlockedSections: [] }
    this.playSound = options.playSound || (() => {})

    this.tokenLocations = [
      { id: "skills-token", section: "skills", hint: "Hidden in the Skills Database" },
      { id: "projects-token", section: "projects", hint: "Buried in the Project Archives" },
      { id: "experience-token", section: "experience", hint: "Secured in the Experience Vault" },
    ]
  }

  render() {
    const card = Card.create({
      className: "bg-gray-900/90 border-blue-500 text-white",
      children: [
        CardHeader.create({
          children: CardTitle.create({
            className: "text-blue-400",
            children: "Data Fragment Collection",
          }),
        }),
        CardContent.create({
          children: `
            <div class="space-y-4">
              <p>Collect 3 data fragments from other unlocked sections to establish communication link.</p>
              <div class="space-y-2" id="tokenList">
                ${this.tokenLocations
                  .map(
                    (token) => `
                  <div class="flex items-center justify-between p-3 bg-gray-800 rounded">
                    <span>${token.hint}</span>
                    <span class="token-status" data-token="${token.id}">
                      ${
                        this.isTokenFound(token.id)
                          ? '<span class="bg-green-600 px-2 py-1 rounded text-xs">✓ Found</span>'
                          : `<button class="collect-btn bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded text-xs text-white" data-token="${token.id}" ${!this.gameState.unlockedSections.includes(token.section) ? "disabled" : ""}>
                          Collect
                        </button>`
                      }
                    </span>
                  </div>
                `,
                  )
                  .join("")}
              </div>
              <div class="text-center">
                <p class="text-sm text-gray-400">Tokens Found: <span id="tokenCount">${this.gameState.tokens}</span>/3</p>
                <button id="hintToggle" class="mt-2 border border-gray-600 px-3 py-1 rounded text-sm text-white hover:bg-gray-700">
                  Show Hint
                </button>
                <div id="hintMessage" class="text-xs text-yellow-400 mt-2 p-3 bg-yellow-400/10 rounded hidden">
                  💡 Visit other unlocked sections and look for hidden token collection buttons!
                </div>
              </div>
            </div>
          `,
        }),
      ],
    })

    this.setupEventListeners(card)

    return card
  }

  setupEventListeners(card) {
    const tokenList = card.querySelector("#tokenList")
    const hintToggle = card.querySelector("#hintToggle")
    const hintMessage = card.querySelector("#hintMessage")

    tokenList.addEventListener("click", (e) => {
      if (e.target.classList.contains("collect-btn")) {
        const tokenId = e.target.dataset.token
        this.collectToken(tokenId, card)
      }
    })

    hintToggle.addEventListener("click", () => {
      if (hintMessage.classList.contains("hidden")) {
        hintMessage.classList.remove("hidden")
        hintToggle.textContent = "Hide Hint"
      } else {
        hintMessage.classList.add("hidden")
        hintToggle.textContent = "Show Hint"
      }
    })
  }

  isTokenFound(tokenId) {
    const tokenIndex = this.tokenLocations.findIndex((t) => t.id === tokenId)
    return this.gameState.tokens > tokenIndex
  }

  collectToken(tokenId, card) {
    this.gameState.tokens++
    this.playSound("collect")

    const tokenStatus = card.querySelector(`[data-token="${tokenId}"]`).parentElement
    tokenStatus.innerHTML = '<span class="bg-green-600 px-2 py-1 rounded text-xs">✓ Found</span>'

    card.querySelector("#tokenCount").textContent = this.gameState.tokens

    if (this.gameState.tokens >= 3) {
      setTimeout(() => this.onComplete(), 1000)
    }
  }

  static create(options) {
    return new TokenHunt(options).render()
  }
}

// Export for global use
window.TokenHunt = TokenHunt
