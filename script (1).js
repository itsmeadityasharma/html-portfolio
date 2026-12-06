// Feature 1: Dark / light mode button
const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light Mode";
  } else {
    themeBtn.textContent = "Dark Mode";
  }
});

// Feature 2: Contact form check
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMsg = document.getElementById("form-success");

function showError(id, text) {
  document.getElementById(id).textContent = text;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();               // stop the page from reloading
  let valid = true;
  successMsg.textContent = "";
  showError("name-error", "");
  showError("email-error", "");
  showError("message-error", "");

  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (nameInput.value.trim() === "") {
    showError("name-error", "Please enter your name.");
    valid = false;
  }
  if (email === "") {
    showError("email-error", "Email cannot be empty.");
    valid = false;
  } else if (!emailPattern.test(email)) {
    showError("email-error", "Please enter a valid email, like name@example.com.");
    valid = false;
  }
  if (messageInput.value.trim() === "") {
    showError("message-error", "Please write a message.");
    valid = false;
  }
  if (valid) {
    successMsg.textContent = "Thank you! Your message has been sent.";
    form.reset();
  }
});

// Feature 3: Back to top button
const backBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backBtn.style.display = "block";
  } else {
    backBtn.style.display = "none";
  }
});

backBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
