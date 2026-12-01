const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => closeMenu());
});

function closeMenu() {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

const form = document.querySelector("#contact-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");
  const status = document.querySelector("#form-status");
  let valid = true;

  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  [name, email, message].forEach(field => field.removeAttribute("aria-invalid"));
  status.textContent = "";

  const nameValue = name.value.trim();
  const emailValue = email.value.trim();
  const messageValue = message.value.trim();

  if (nameValue === "") {
    document.querySelector("#name-error").textContent = "Please enter your name.";
    name.setAttribute("aria-invalid", "true");
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
    document.querySelector("#email-error").textContent = "Please enter a valid email.";
    email.setAttribute("aria-invalid", "true");
    valid = false;
  }

  if (messageValue.length < 10) {
    document.querySelector("#message-error").textContent = "Message must be at least 10 characters.";
    message.setAttribute("aria-invalid", "true");
    valid = false;
  }

  if (!valid) {
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  status.textContent = "Thanks! Your message has been sent.";
  form.reset();
});
