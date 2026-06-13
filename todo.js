const display = document.querySelector("#display");
const button = document.querySelector("#btn");
const list = document.querySelector("#list-container");

button.addEventListener("click", function () {
  if (display.value.trim() === "") {
    alert("ENTER YOUR TASK");
  } else {
    let li = document.createElement("li");
    li.innerHTML = display.value;
    list.append(li);

    let del = document.createElement("span");
    del.innerHTML = "\u00d7";
    li.append(del);

    display.value = "";
  }
});

list.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
  }

  if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
  }
});
