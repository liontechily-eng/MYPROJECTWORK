const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const equal = document.querySelector(".equal");
const clear = document.querySelector(".ce");
const del = document.querySelector(".de");
buttons.forEach((button) => {
  button.addEventListener("click", function () {
    display.value += button.innerHTML;
  });
});

del.addEventListener("click", function () {
  display.value = display.value.slice(0, -1);
});

clear.addEventListener("click", function () {
  display.value = "";
});

equal.addEventListener("click", function () {
  display.value = eval(display.value);
});
