// Fade-in animation on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('show');
      }, index * 100); // Delay per item
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade').forEach((el) => {
  observer.observe(el);
});

// Typing effect with auto-delete (looping)
const texts = [
  "Hafiz Trio Ramadhan",
  "Front-End Developer",
  "UI Designer",
  "Web Developer Modern"
];

let index = 0;       // Index of the current string
let charIndex = 0;   // Index of the current character
let isDeleting = false; // Flag for deleting
const speed = 100;   // Typing speed in ms
const el = document.getElementById("typing-text");

function typeLoop() {
  const currentText = texts[index];

  if (!isDeleting) {
    // Add character
    el.textContent = currentText.substring(0, charIndex++);
  } else {
    // Remove character
    el.textContent = currentText.substring(0, charIndex--);
  }

  let delay = speed;

  if (!isDeleting && charIndex === currentText.length) {
    // Pause at end of word
    delay = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Move to next word
    isDeleting = false;
    index = (index + 1) % texts.length;
    delay = 500;
  }

  setTimeout(typeLoop, delay);
}

// Start typing loop
typeLoop();