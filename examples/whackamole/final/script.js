const mole = document.getElementById('mole')
const scoreText = document.getElementById('score')
const timeText = document.getElementById('time')

let score = 0
let timeLeft = 30
let timer

function relocate() {
  // The game starts with the first click
  if (!timer) timer = setInterval(tick, 1000)

  score++
  scoreText.textContent = score

  // The box is 320 pixels wide and the mole is 64, so it fits from 0 to 256
  mole.style.left = Math.random() * 256 + 'px'
  mole.style.top = Math.random() * 256 + 'px'
}

function tick() {
  timeLeft--
  timeText.textContent = timeLeft

  if (timeLeft === 0) {
    clearInterval(timer)
    mole.disabled = true
  }
}

mole.addEventListener('click', relocate)
