// Welcome message after 3 seconds
setTimeout(() => {
  document.getElementById("welcome").innerText = "Welcome!";
}, 3000);

// 1. setTimeout
const timeoutMsg = document.getElementById("timeoutMsg");
document.getElementById("timeoutBtn").addEventListener("click", () => {
  timeoutMsg.innerText = "Waiting...";
  setTimeout(() => {
    timeoutMsg.innerText = "Hello after 2 seconds!";
  }, 2000);
});

// 2. Countdown
let seconds = 10;
let timer = null;
const countdownEl = document.getElementById("countdown");

document.getElementById("startBtn").addEventListener("click", () => {
  if (timer) return;
  if (seconds === 0) seconds = 10;
  countdownEl.innerText = seconds;
  timer = setInterval(() => {
    seconds--;
    countdownEl.innerText = seconds;
    if (seconds === 0) {
      clearInterval(timer);
      timer = null;
      countdownEl.innerText = "Time's up!";
    }
  }, 1000);
});

document.getElementById("stopBtn").addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
});

document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  seconds = 10;
  countdownEl.innerText = seconds;
});

// 3. Stopwatch
let sw = 0;
let swTimer = null;
const swEl = document.getElementById("stopwatch");

function showStopwatch() {
  const m = String(Math.floor(sw / 60)).padStart(2, "0");
  const s = String(sw % 60).padStart(2, "0");
  swEl.innerText = m + ":" + s;
}

document.getElementById("swStart").addEventListener("click", () => {
  if (swTimer) return;
  swTimer = setInterval(() => {
    sw++;
    showStopwatch();
  }, 1000);
});

document.getElementById("swStop").addEventListener("click", () => {
  clearInterval(swTimer);
  swTimer = null;
});

document.getElementById("swReset").addEventListener("click", () => {
  clearInterval(swTimer);
  swTimer = null;
  sw = 0;
  showStopwatch();
});

// 4. Live clock
const clockEl = document.getElementById("clock");
function updateClock() {
  clockEl.innerText = new Date().toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);

// Promise + async/await (see the Console)
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
async function main() {
  console.log("Loading...");
  await wait(1000);
  console.log("Done!");
}
main();

// 5. Users: fetch + search
const loadBtn = document.getElementById("loadBtn");
const search = document.getElementById("search");
const userStatus = document.getElementById("userStatus");
const userList = document.getElementById("userList");
let allUsers = [];

function renderUsers(list) {
  userList.innerHTML = "";
  for (const user of list) {
    const li = document.createElement("li");
    li.innerText = user.name + " (" + user.email + ")";
    userList.append(li);
  }
  userStatus.className = "ok";
  userStatus.innerText = list.length + " users";
}

async function loadUsers() {
  userStatus.className = "";
  userStatus.innerText = "Loading...";
  userList.innerHTML = "";
  loadBtn.disabled = true;
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Server error: " + res.status);
    allUsers = await res.json();
    renderUsers(allUsers);
  } catch (error) {
    userStatus.className = "error";
    userStatus.innerText = "Could not load users. Check your internet.";
    console.log(error);
  } finally {
    loadBtn.disabled = false;
  }
}
loadBtn.addEventListener("click", loadUsers);

search.addEventListener("input", () => {
  const text = search.value.trim().toLowerCase();
  const result = allUsers.filter((u) => u.name.toLowerCase().includes(text));
  renderUsers(result);
});

// 6. Posts
const postBtn = document.getElementById("postBtn");
const postStatus = document.getElementById("postStatus");
const postList = document.getElementById("postList");

async function loadPosts() {
  postStatus.className = "";
  postStatus.innerText = "Loading...";
  postList.innerHTML = "";
  postBtn.disabled = true;
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    if (!res.ok) throw new Error("Server error: " + res.status);
    const posts = await res.json();
    for (const post of posts) {
      const li = document.createElement("li");
      li.innerText = post.title;
      postList.append(li);
    }
    postStatus.className = "ok";
    postStatus.innerText = posts.length + " posts loaded";
  } catch (error) {
    postStatus.className = "error";
    postStatus.innerText = "Could not load posts. Check your internet.";
    console.log(error);
  } finally {
    postBtn.disabled = false;
  }
}
postBtn.addEventListener("click", loadPosts);

// 7. Random quote
const quoteBtn = document.getElementById("quoteBtn");
const quoteStatus = document.getElementById("quoteStatus");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");

async function loadQuote() {
  quoteStatus.className = "";
  quoteStatus.innerText = "Loading...";
  quoteText.innerText = "";
  quoteAuthor.innerText = "";
  quoteBtn.disabled = true;
  try {
    const res = await fetch("https://dummyjson.com/quotes/random");
    if (!res.ok) throw new Error("Server error: " + res.status);
    const data = await res.json();
    quoteText.innerText = '"' + data.quote + '"';
    quoteAuthor.innerText = "- " + data.author;
    quoteStatus.innerText = "";
  } catch (error) {
    quoteStatus.className = "error";
    quoteStatus.innerText = "Could not load a quote right now. Try again later.";
    console.log(error);
  } finally {
    quoteBtn.disabled = false;
  }
}
quoteBtn.addEventListener("click", loadQuote);

// 8. try / catch
const jsonInput = document.getElementById("jsonInput");
const parseOut = document.getElementById("parseOut");

document.getElementById("parseBtn").addEventListener("click", () => {
  try {
    const data = JSON.parse(jsonInput.value);
    parseOut.className = "ok";
    parseOut.innerText = "Valid JSON: " + JSON.stringify(data);
  } catch (error) {
    parseOut.className = "error";
    parseOut.innerText = "Invalid JSON. Check quotes and brackets.";
  }
});