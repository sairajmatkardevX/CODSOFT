// script.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks for contacting SolnX! We'll get back to you shortly.");
    form.reset();
  });
});
