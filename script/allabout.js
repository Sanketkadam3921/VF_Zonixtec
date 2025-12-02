const aboutToggle = document.querySelector(".about-toggle");
const aboutDropdown = document.querySelector(".about-dropdown");
const aboutClose = document.querySelector(".about-close");

aboutToggle.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation(); // Prevent event from bubbling to navbar
  aboutDropdown.classList.toggle("active");
});

// Close button
aboutClose.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevent event from bubbling
  aboutDropdown.classList.remove("active");
});

// Close on outside click (only on desktop)
document.addEventListener("click", (e) => {
  // Don't close if clicking inside mobile menu on mobile devices
  const isMobile = window.innerWidth <= 768;
  const navLinks = document.querySelector(".nav-links");
  
  if (isMobile && navLinks && navLinks.contains(e.target)) {
    // If click is inside mobile menu, don't close the about dropdown
    return;
  }
  
  if (!aboutDropdown.contains(e.target) && !aboutToggle.contains(e.target)) {
    aboutDropdown.classList.remove("active");
  }
});
