const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll("#navLinks a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));

// Project category filters, including an accessible empty state.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const emptyState = document.getElementById("emptyState");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    projectCards.forEach(card => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });
    emptyState.hidden = visibleCount !== 0;
  });
});

// Front-end demonstration form: validate honestly; no message is transmitted.
const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");
const fields = [
  { id: "name", error: "nameError", message: "Please enter your name.", valid: value => value.trim().length > 0 },
  { id: "email", error: "emailError", message: "Enter a valid email address.", valid: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) },
  { id: "subject", error: "subjectError", message: "Please enter a subject.", valid: value => value.trim().length > 0 },
  { id: "message", error: "messageError", message: "Please enter a message.", valid: value => value.trim().length > 0 }
];
fields.forEach(field => {
  document.getElementById(field.id).addEventListener("input", () => {
    document.getElementById(field.error).textContent = "";
    document.getElementById(field.id).removeAttribute("aria-invalid");
  });
});
form.addEventListener("submit", event => {
  event.preventDefault();
  let validForm = true;
  fields.forEach(field => {
    const input = document.getElementById(field.id);
    const error = document.getElementById(field.error);
    const valid = field.valid(input.value);
    error.textContent = valid ? "" : field.message;
    input.setAttribute("aria-invalid", String(!valid));
    if (!valid) validForm = false;
  });
  if (!validForm) {
    feedback.textContent = "Please correct the highlighted fields. Your entries have been kept.";
    feedback.className = "form-feedback error";
    return;
  }
  feedback.textContent = "The form is valid, but this demonstration does not send or store messages. Please contact me through the GitHub profile link.";
  feedback.className = "form-feedback";
});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
