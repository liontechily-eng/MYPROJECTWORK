const display = document.getElementById("display");
const add = document.getElementById("add");
const minus = document.getElementById("minus");
const reset = document.getElementById("reset");

let count = 0;

add.addEventListener("click", () => {
  count += 1;
  display.innerHTML = count;
  checker();
});

minus.addEventListener("click", () => {
  count -= 1;
  display.innerHTML = count;
  checker();
});

reset.addEventListener("click", () => {
  count = 0;
  display.innerHTML = count;
  checker();
});

const checker = () => {
  if (count <= -1) {
    display.style.color = "red";
  } else if (count >= 10) {
    display.style.color = "green";
  } else {
    display.style.color = "grey";
  }
};
