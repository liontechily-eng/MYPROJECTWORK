const menu = document.querySelector(".menu");

const nav = document.querySelector("#nav-links");

menu.addEventListener("click", function () {
  nav.classList.toggle("show");
  menu.innerHTML = "✖";
  if (nav.classList.contains("show")) {
    menu.innerHTML = "✖";
  } else {
    menu.innerHTML = "☰";
  }
});
