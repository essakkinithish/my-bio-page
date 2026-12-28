// 1. Counter
let count = 0;
const countEl = document.getElementById("count");

function change(amount) {
 if (count + amount < 0) return;
  count = count + amount;
  countEl.innerText = count;
}

document.getElementById("plus").addEventListener("click", () => change(1));
document.getElementById("minus").addEventListener("click", () => change(-1));
document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  countEl.innerText = count;
});

// 2. Dark mode
document.getElementById("darkBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const darkBtn = document.getElementById("darkBtn");

  if (document.body.classList.contains("dark")) {
    darkBtn.innerText = "Light mode";
  } else {
    darkBtn.innerText = "Dark mode";
  }
});

// 3. Tip calculator
const bill = document.getElementById("bill");
const tipOut = document.getElementById("tipOut");
const tipPercent = document.getElementById("tipPercent");

document.getElementById("tipBtn").addEventListener("click", () => {
  const amount = Number(bill.value);
  const percent = Number(tipPercent.value);
 

  if (bill.value.trim() === "" || amount <= 0) {
    tipOut.innerText = "Please enter a valid bill amount";
    tipOut.className = "error";
    return;
  }

  const tip = amount * percent / 100;
  const total = amount + tip;

  tipOut.className = "";
  tipOut.innerText =
    "Tip: Rs " + tip.toFixed(2) +
    " | Total: Rs " + total.toFixed(2);

   
});

// 4. To-do list (count + save)
const task = document.getElementById("task");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((t, index) => {
    const li = document.createElement("li");
    if (t.done) li.classList.add("done");

    const span = document.createElement("span");
    span.innerText = t.text + " ";

    const del = document.createElement("button");
    del.innerText = "Delete";
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    li.addEventListener("click", () => {
      t.done = !t.done;
      saveTasks();
      renderTasks();
    });

    li.append(span, del);
    taskList.append(li);
  });

  taskCount.innerText = tasks.length + (tasks.length === 1 ? " task" : " tasks");
}

function addTask() {
  const text = task.value.trim();
  if (text === "") return;

  tasks.push({ text: text, done: false });
  saveTasks();
  renderTasks();
  task.value = "";
}

document.getElementById("addTask").addEventListener("click", addTask);
task.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

renderTasks();
// 5. Guess the number
let secret = Math.floor(Math.random() * 10) + 1;
let tries = 0;
console.log("Secret (for testing):", secret);

const guessInput = document.getElementById("guess");
const hint = document.getElementById("hint");
const triesEl = document.getElementById("tries");

document.getElementById("guessBtn").addEventListener("click", () => {
  if (guessInput.value.trim() === "") {
    hint.innerText = "Please enter a number";
    return;
  }

  const g = Number(guessInput.value);
  tries++;

  if (g > secret) {
    hint.innerText = "Too high!";
  } else if (g < secret) {
    hint.innerText = "Too low!";
  } else {
    hint.innerText = "Correct!";
  }

  triesEl.innerText = "Tries: " + tries;
  guessInput.value = "";
});

document.getElementById("newGame").addEventListener("click", () => {
  secret = Math.floor(Math.random() * 10) + 1;
  tries = 0;
  hint.innerText = "";
  triesEl.innerText = "";
  console.log("Secret (for testing):", secret);
});
