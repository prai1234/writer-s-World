// script.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const registerBox = document.getElementById("registerText");
  const registerLink = document.querySelector(".register-link");
  const socialButtons = document.querySelectorAll(".social-btn");

  // Helper: show the hidden register section
  function showRegister() {
    if (registerBox) registerBox.classList.remove("hidden");
  }

  // 1) When user clicks "Log In", prevent page reload and show register section
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Basic read of inputs (optional)
      const username = form.elements.username?.value?.trim();
      const password = form.elements.password?.value;

      // If you want: only show register when something is missing
      // if (!username || !password) showRegister();

      // For now: always show register section after clicking Log In
      showRegister();
    });
  }

  // 2) When user clicks "Register", show the register section and scroll to it
  if (registerLink) {
    registerLink.addEventListener("click", (e) => {
      e.preventDefault(); // stops jumping instantly to #register
      showRegister();

      // smooth scroll to the register area inside the box
      const registerAnchor = document.getElementById("register");
      if (registerAnchor) {
        registerAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // 3) Social buttons: UI only (no real OAuth yet) — show a message
  socialButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      showRegister();

      const name =
        btn.classList.contains("google")
          ? "Google"
          : btn.classList.contains("facebook")
          ? "Facebook"
          : btn.classList.contains("instagram")
          ? "Instagram"
          : btn.classList.contains("twitter")
          ? "Twitter"
          : "Social";

      alert(`${name} registration is not connected yet (UI only).`);
    });
  });
});
