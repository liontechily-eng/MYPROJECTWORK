const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const equal = document.querySelector(".equal");
const clear = document.querySelector(".ce");

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    display.value += button.innerHTML;
  });
});

clear.addEventListener("click", function () {
  display.value = "";
});

equal.addEventListener("click", function () {
  display.value = eval(display.value);
});
