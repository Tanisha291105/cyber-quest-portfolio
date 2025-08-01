import { CardContent } from "@/components/ui/card"
import { CardTitle } from "@/components/ui/card"
import { CardHeader } from "@/components/ui/card"
import { Card } from "@/components/ui/card"
// Logic Puzzle Challenge Component
class LogicPuzzle {
  constructor(options = {}) {
    this.onComplete = options.onComplete || (() => {})
    this.onCancel = options.onCancel || (() => {})
    this.playSound = options.playSound || (() => {})
    this.sequence = [2, 4, 8, 16]
  }

  render() {
    const card = Card.create({
      className: "bg-gray-900/90 border-purple-500 text-white",
      children: [
        CardHeader.create({
          children: CardTitle.create({
            className: "text-purple-400",
            children: "Quantum Logic Gate",
          }),
        }),
        CardContent.create({
          children: `
            <div class="space-y-4">
              <p>Complete the sequence:</p>
              <div class="flex items-center gap-2 text-2xl font-mono">
                ${this.sequence.map((num) => `<span class="bg-purple-600 px-3 py-2 rounded">${num}</span>`).join("")}
                <span class="text-purple-400">→</span>
                <input type="number" id="sequenceAnswer" class="bg-gray-800 border border-purple-500 px-3 py-2 rounded w-20 text-center text-white" placeholder="?">
              </div>
              <button id="submitAnswerBtn" class="bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded text-white">
                Submit Answer
              </button>
              <p class="text-sm text-gray-400">Hint: Each number is double the previous one</p>
            </div>
          `,
        }),
      ],
    })

    this.setupEventListeners(card)

    return card
  }

  setupEventListeners(card) {
    const submitBtn = card.querySelector("#submitAnswerBtn")
    const answerInput = card.querySelector("#sequenceAnswer")

    submitBtn.addEventListener("click", () => {
      const answer = answerInput.value
      if (answer === "32") {
        this.onComplete()
      } else {
        this.playSound("wrong")
        answerInput.style.borderColor = "#ef4444"
        setTimeout(() => {
          answerInput.style.borderColor = "#7c3aed"
        }, 1000)
      }
    })

    answerInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        submitBtn.click()
      }
    })
  }

  static create(options) {
    return new LogicPuzzle(options).render()
  }
}

// Export for global use
window.LogicPuzzle = LogicPuzzle
