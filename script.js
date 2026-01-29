const box = document.querySelector(".box");
const btn = document.querySelector(".btn");
const input = document.querySelector(".inpt");
const checkbox = document.querySelector(".check");
const change = document.querySelector(".add")

btn.addEventListener("click", function () {
  const inputValue = input.value.trim();
  if (inputValue === "") {
    alert("Пожалуйста, введите задачу!");
    return;
  }
  const box = document.createElement("div");
  box.innerHTML = `<div class="box flex justify-between p-5" id="boxx">
                <h1 class="bg-none rounded-xl h-15 w-52 task-text flex items-center text-white">${inputValue}</h1>
                <div class="form-check flex items-center justify-between gap-2">
                    <input class="rounded-full form-check-input h-8 w-8 p-5 check bg-none" type="checkbox" value="" />
                    <div ><svg class="bg-white" width="32px" height="32px" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.5 5V20M5 12.5H20" stroke="#121923" stroke-width="1.2"/>
</svg></div>
                </div>`;
  document.querySelector(".container").appendChild(box);
  input.value = "";
});

document.addEventListener("change", function (e) {
  if (e.target.classList.contains("check")) {
    const taskElement = e.target.closest(".box");
    if (e.target.checked) {
      taskElement.classList.add("hidden");
      alert("Task Completed")
    } else {
      taskElement.classList.remove("hidden");
    }
  }
});

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("task-text")) {
    const currentText = e.target.innerText;
    input.value = currentText;
    input.focus();
    const taskElement = e.target.closest(".box");
    taskElement.remove();
  }
});