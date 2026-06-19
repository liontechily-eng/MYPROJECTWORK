const bar = document.querySelector(".bar");
const percentage = document.querySelector("#writeUp");

let moveMent = 0;

const progress = setInterval(function () {
  moveMent++;
  percentage.textContent = `${moveMent} %`;
  bar.style.width = `${moveMent}%`;

  if (moveMent >= 100) {
    bar.style.width = "100%";
    percentage.textContent = "Completed ✅";
    clearInterval(progress);
  }
}, 100);
