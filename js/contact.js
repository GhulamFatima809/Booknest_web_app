const form = document.querySelector(".contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");

// shows a message under one box. Empty text means no error
function showError(input, text) {
  document.querySelector(`#${input.id}-error`).textContent = text;
  input.setAttribute("aria-invalid", text !== "");
}

// each function gives back an error message, or "" if all is good
function checkName() {
  return nameInput.value.trim() === "" ? "Please enter your name." : "";
}

function checkEmail() {
  const email = emailInput.value.trim();
  if (email === "") {
    return "Please enter your email.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Please enter a real email, like name@example.com.";
  }
  return "";
}

function checkMessage() {
  const message = messageInput.value.trim();
  if (message === "") {
    return "Please write a message.";
  }
  if (message.length < 20) {
    return "Your message must have at least 20 characters.";
  }
  return "";
}

// runs when the user clicks Send
form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const nameError = checkName();
  const emailError = checkEmail();
  const messageError = checkMessage();

  showError(nameInput, nameError);
  showError(emailInput, emailError);
  showError(messageInput, messageError);

  if (nameError || emailError || messageError) {
    return;
  }

  formStatus.textContent = "Thank you! Your message was sent.";
  form.reset();
});