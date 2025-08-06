// script.js

function sendToWhatsApp(event) {
  event.preventDefault(); // Stop form from refreshing

  const name = document.getElementById("name").value;
  const platform = document.getElementById("platform").value;
  const service = document.getElementById("service").value;
  const link = document.getElementById("link").value;
  const quantity = document.getElementById("quantity").value;

  const message = `New Order from ${name}%0APlatform: ${platform}%0AService: ${service}%0AQuantity: ${quantity}%0ALink: ${link}`;
  const phone = "233554263293";

  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}// For future interactive features
document.addEventListener("DOMContentLoaded", () => {
  console.log("About page loaded.");
});document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((q) => {
    q.addEventListener("click", () => {
      const answer = q.nextElementSibling;

      // Toggle visibility
      answer.style.display = answer.style.display === "block" ? "none" : "block";
    });
  });
});document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const password = form.querySelector('input[name="password"]');
  const confirm = form.querySelector('input[name="confirm"]');

  form.addEventListener("submit", (e) => {
    if (password.value !== confirm.value) {
      e.preventDefault();
      alert("Passwords do not match. Please try again.");
    }
  });
});document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector("form");

  loginForm.addEventListener("submit", (e) => {
    const email = loginForm.querySelector('input[name="email"]').value;
    const password = loginForm.querySelector('input[name="password"]').value;

    // Just for demo - you can later replace with real login check
    if (!email || !password) {
      e.preventDefault();
      alert("Please fill out all fields.");
    }
  });
});