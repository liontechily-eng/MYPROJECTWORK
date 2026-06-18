const button = document.getElementById("btn");
const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");

let max = 6;
let min = 1;
let random1;
let random2;
let random3;

button.addEventListener("click", function () {
  random1 = Math.floor(Math.random() * max) + min;
  screen1.textContent = random1;

  random2 = Math.floor(Math.random() * max) + min;
  screen2.textContent = random2;

  random3 = Math.floor(Math.random() * max) + min;
  screen3.textContent = random3;
});
