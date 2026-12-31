function sayThatWasEasy() {
  var thatWasEasy = new Audio('that_was_easy.mp3')
  thatWasEasy.play()
}

var easy = document.querySelector('#easy')
easy.addEventListener('click', sayThatWasEasy)

document.addEventListener('keydown', delegateKeypress)

function delegateKeypress(event) {
  if (event.key === ' ') {
    event.preventDefault()
    if (event.repeat) return
    easy.click()
  }
}
