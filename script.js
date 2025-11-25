

document.addEventListener("DOMContentLoaded", () => {































  // Typing animation
  const typingText = document.getElementById("typing-text");
  if (typingText) {
    const text = "MCA Student | Full Stack Developer";
    let index = 0;

    function type() {
      typingText.textContent = text.slice(0, index);
      index++;
      if (index > text.length) {
        index = 0; // Reset index to restart the animation
      }
      setTimeout(type, 50); // Adjust typing speed here (milliseconds)
    }
    type();
  }
// Fake form submission feedback

    const contactForm = document.getElementById("contactForm");
    const msg = document.getElementById("form-message");

    if (contactForm && msg) {
    msg.style.opacity = "0"; // ensure clean start
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            msg.textContent = "✅ Message Sent Successfully!";
            msg.classList.add("show");
            setTimeout(() => {
                msg.classList.remove("show");
            }, 2000);
            e.target.reset();
        });
    }

  // Scroll Reveal Animation
  function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    for (let i = 0; i < reveals.length; i++) {
      const windowHeight = window.innerHeight;
      const revealTop = reveals[i].getBoundingClientRect().top;
      const revealPoint = 100;

      if (revealTop < windowHeight - revealPoint) {
        reveals[i].classList.add("active");
      }
    }
  }

  window.addEventListener("scroll", reveal);

  // Initial call to reveal to show elements that are already in view on page load
  reveal();
});

    const contactForm = document.getElementById("contactForm");
    const msg = document.getElementById("form-message");

    if (contactForm && msg) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            msg.textContent = "✅ Message Sent Successfully!";
            msg.classList.add("show");
            setTimeout(() => {
                msg.classList.remove("show");
            }, 2000);
            e.target.reset();
        });
    }
});