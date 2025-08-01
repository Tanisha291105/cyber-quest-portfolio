import { CardContent } from "@/components/ui/card"
import { CardTitle } from "@/components/ui/card"
import { CardHeader } from "@/components/ui/card"
import { Card } from "@/components/ui/card"
// Debug Challenge Component
class DebugChallenge {
  constructor(options = {}) {
    this.onComplete = options.onComplete || (() => {})
    this.onCancel = options.onCancel || (() => {})
    this.fixed = false
  }

  render() {
    const buggyCode = `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price;
  }
  return total;
}`

    const fixedCode = `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`

    const card = Card.create({
      className: "bg-gray-900/90 border-pink-500 text-white",
      children: [
        CardHeader.create({
          children: CardTitle.create({
            className: "text-pink-400",
            children: "Bug Extermination Protocol",
          }),
        }),
        CardContent.create({
          children: `
            <div class="space-y-4">
              <p>Find and fix the bug in this code:</p>
              <pre class="bg-black p-4 rounded text-green-400 text-sm overflow-x-auto" id="codeBlock"><code>${buggyCode}</code></pre>
              <div class="flex gap-2">
                <button id="fixBugBtn" class="bg-green-600 hover:bg-green-500 px-4 py-2 rounded text-white">
                  Fix: Change &lt;= to &lt;
                </button>
                <button id="submitFixBtn" class="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded text-white" disabled>
                  Submit Fix
                </button>
              </div>
              <div id="successMessage" class="text-green-400 hidden">
                ✅ Bug fixed! The loop was going out of bounds.
              </div>
            </div>
          `,
        }),
      ],
    })

    this.setupEventListeners(card, fixedCode)

    return card
  }

  setupEventListeners(card, fixedCode) {
    const fixBugBtn = card.querySelector("#fixBugBtn")
    const submitFixBtn = card.querySelector("#submitFixBtn")
    const codeBlock = card.querySelector("#codeBlock code")
    const successMessage = card.querySelector("#successMessage")

    fixBugBtn.addEventListener("click", () => {
      this.fixed = true
      codeBlock.textContent = fixedCode
      submitFixBtn.disabled = false
      successMessage.classList.remove("hidden")
      fixBugBtn.disabled = true
    })

    submitFixBtn.addEventListener("click", () => {
      if (this.fixed) {
        this.onComplete()
      }
    })
  }

  static create(options) {
    return new DebugChallenge(options).render()
  }
}

// Export for global use
window.DebugChallenge = DebugChallenge
