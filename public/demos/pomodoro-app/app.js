const timeDisplay = document.getElementById('time');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');
const workInput = document.getElementById('work-duration');
const breakInput = document.getElementById('break-duration');
const addTaskButton = document.getElementById('add-task');
const newTaskInput = document.getElementById('new-task');
const taskList = document.getElementById('task-list');

let timer;
let isRunning = false;
let workDuration = 25 * 60;
let breakDuration = 5 * 60;
let timeRemaining = workDuration;
let isWorkTime = true;

startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);
resetButton.addEventListener('click', resetTimer);
addTaskButton.addEventListener('click', addTask);
workInput.addEventListener('change', updateWorkDuration);
breakInput.addEventListener('change', updateBreakDuration);

function startTimer() {
  if (!isRunning) {
    timer = setInterval(updateTimer, 1000);
    isRunning = true;
  }
}

function stopTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  timeRemaining = isWorkTime ? workDuration : breakDuration;
  updateDisplay();
}

function updateTimer() {
  if (timeRemaining > 0) {
    timeRemaining--;
    updateDisplay();
  } else {
    isWorkTime = !isWorkTime;
    timeRemaining = isWorkTime ? workDuration : breakDuration;
    alert(isWorkTime ? 'Time to work!' : 'Take a break!');
  }
}

function updateDisplay() {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  timeDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function updateWorkDuration() {
  const minutes = Number(workInput.value);
  if (Number.isFinite(minutes) && minutes >= 1) {
    workDuration = minutes * 60;
    if (isWorkTime && !isRunning) {
      timeRemaining = workDuration;
      updateDisplay();
    }
  }
}

function updateBreakDuration() {
  const minutes = Number(breakInput.value);
  if (Number.isFinite(minutes) && minutes >= 1) {
    breakDuration = minutes * 60;
    if (!isWorkTime && !isRunning) {
      timeRemaining = breakDuration;
      updateDisplay();
    }
  }
}

function addTask() {
  const taskText = newTaskInput.value;
  if (taskText.trim() !== '') {
    const taskItem = document.createElement('li');
    taskItem.textContent = taskText;
    taskList.appendChild(taskItem);
    newTaskInput.value = '';
  }
}
