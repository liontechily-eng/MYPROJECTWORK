const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const milliseconds = document.getElementById("milliseconds");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let timer = null;
let isRunning = false;
let startTime = 0;
let elapsedTime = 0;

startBtn.addEventListener("click", function () {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    timer = setInterval(update, 10);
    isRunning = true;
  }
});

function update() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;

  hrs = Math.floor(elapsedTime / (1000 * 60 * 60));
  mins = Math.floor((elapsedTime / (1000 * 60)) % 60);
  secs = Math.floor((elapsedTime / 1000) % 60);
  ms = Math.floor((elapsedTime % 1000) / 10);

  hours.innerHTML = String(hrs).padStart(2, "0");
  minutes.innerHTML = String(mins).padStart(2, "0");
  seconds.innerHTML = String(secs).padStart(2, "0");
  milliseconds.innerHTML = String(ms).padStart(2, "0");
}

stopBtn.addEventListener("click", function () {
  if (isRunning) {
    clearInterval(timer);
    elapsedTime = Date.now() - startTime;
    isRunning = false;
  }
});

resetBtn.addEventListener("click", function () {
  clearInterval(timer);
  isRunning = false;
  startTime = 0;
  elapsedTime = 0;
  timer = null;
  hours.innerHTML = "00";
  minutes.innerHTML = "00";
  seconds.innerHTML = "00";
  milliseconds.innerHTML = "00";
});
