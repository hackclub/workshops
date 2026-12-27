// Paste your own Firebase project's config here (Project settings > Your apps).
// Part I of the guide shows how to make the project, turn on Anonymous sign-in and set the database rules.
var config = {
  apiKey: 'YOUR_FIREBASE_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  databaseURL: 'https://YOUR_PROJECT-default-rtdb.firebaseio.com',
  storageBucket: 'YOUR_PROJECT.appspot.com'
}
firebase.initializeApp(config)

var pointsData
var points = []

function setup() {
  var canvas = createCanvas(400, 400)
  background(255)
  fill(0)
  noLoop()
  firebase.auth().signInAnonymously().then(function () {
    pointsData = firebase.database().ref('points')
    pointsData.on('child_added', function (point) {
      points.push(point.val())
    })
    pointsData.on('child_removed', function () {
      points = []
    })
    loop()
  }).catch(function (error) {
    console.error('Could not sign in to Firebase:', error)
  })

  canvas.mousePressed(drawPoint)
  canvas.mouseMoved(drawPointIfMousePressed)
}

function draw() {
  background(255)

  for (var i = 0; i < points.length; i++) {
    var point = points[i]
    circle(point.x, point.y, 5)
  }
}

function drawPoint() {
  if (pointsData) {
    pointsData.push({ x: mouseX, y: mouseY })
  }
}

function drawPointIfMousePressed() {
  if (mouseIsPressed) {
    drawPoint()
  }
}

$('#saveDrawing').on('click', saveDrawing)

function saveDrawing() {
  saveCanvas()
}

$('#clearDrawing').on('click', clearDrawing)

function clearDrawing() {
  if (pointsData) pointsData.remove()
  points = []
}
