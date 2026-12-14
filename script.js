console.log("JS working!");

const btn = document.getElementById("greetBtn");
const text = document.getElementById("greetText");

btn.addEventListener("click", function () {
  text.textContent = "Hello, I am Nithish! Welcome to my page.";
});
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMsg.textContent = "Please fill all the fields.";
    formMsg.style.color = "red";
  } else {
    formMsg.textContent = "Thank you, " + name + "! Message sent.";
    formMsg.style.color = "green";
    form.reset();
  }
});