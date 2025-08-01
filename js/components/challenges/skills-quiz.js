import { CardContent } from "@/components/ui/card"
import { CardTitle } from "@/components/ui/card"
import { CardHeader } from "@/components/ui/card"
import { Card } from "@/components/ui/card"
// Skills Quiz Challenge Component
class SkillsQuiz {
  constructor(options = {}, portfolioData) {
    this.onComplete = options.onComplete || (() => {})
    this.onCancel = options.onCancel || (() => {})
    this.playSound = options.playSound || (() => {})

    this.currentQuestion = 0
    this.score = 0
    this.questions = portfolioData.quizQuestions
  }

  render() {
    const card = Card.create({
      className: "bg-gray-900/90 border-blue-500 text-white",
      children: [
        CardHeader.create({
          children: CardTitle.create({
            className: "text-blue-400",
            children: `Neural Network Access - Question <span id="questionNumber">1</span>/${this.questions.length}`,
          }),
        }),
        CardContent.create({
          children: `
            <div class="space-y-4">
              <p class="text-lg" id="questionText"></p>
              <div class="grid grid-cols-1 gap-2" id="optionsGrid"></div>
              <div class="text-sm text-gray-400">
                Score: <span id="quizScore">0</span>/<span id="quizProgress">1</span>
              </div>
            </div>
          `,
        }),
      ],
    })

    this.setupEventListeners(card)
    this.displayQuestion(card)

    return card
  }

  setupEventListeners(card) {
    const optionsGrid = card.querySelector("#optionsGrid")
    optionsGrid.addEventListener("click", (e) => {
      if (e.target.classList.contains("option-btn")) {
        const answerIndex = Number.parseInt(e.target.dataset.index)
        this.handleAnswer(answerIndex, card)
      }
    })
  }

  displayQuestion(card) {
    const question = this.questions[this.currentQuestion]

    card.querySelector("#questionNumber").textContent = this.currentQuestion + 1
    card.querySelector("#questionText").textContent = question.question
    card.querySelector("#quizScore").textContent = this.score
    card.querySelector("#quizProgress").textContent = this.currentQuestion + 1

    const optionsGrid = card.querySelector("#optionsGrid")
    optionsGrid.innerHTML = question.options
      .map(
        (option, index) => `
        <button class="option-btn bg-purple-600 hover:bg-purple-500 text-left justify-start px-4 py-2 rounded text-white" data-index="${index}">
          ${option}
        </button>
      `,
      )
      .join("")
  }

  handleAnswer(answerIndex, card) {
    const question = this.questions[this.currentQuestion]

    if (answerIndex === question.correct) {
      this.score++
      this.playSound("correct")
    } else {
      this.playSound("wrong")
    }

    if (this.currentQuestion < this.questions.length - 1) {
      this.currentQuestion++
      setTimeout(() => this.displayQuestion(card), 500)
    } else {
      setTimeout(() => {
        if (this.score >= 2) {
          this.onComplete()
        } else {
          this.onCancel()
        }
      }, 500)
    }
  }

  static create(options, portfolioData) {
    return new SkillsQuiz(options, portfolioData).render()
  }
}

// Export for global use
window.SkillsQuiz = SkillsQuiz
