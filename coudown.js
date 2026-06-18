const display = document.getElementById("display");

let startTime = 10;
let min = 0;
let sec = 0;

const countDown = setInterval(function () {
  if (display.textContent === "00:00") {
    display.style.color = "red";
    display.textContent = "Time up!😡";
    clearInterval(countDown);
    return;
  }

  startTime--;
  min = Math.floor(startTime / 60);
  sec = startTime % 60;

  if (min < 10) min = "0" + min;
  if (sec < 10) sec = "0" + sec;

  display.textContent = `${min}:${sec}`;
}, 1000);
