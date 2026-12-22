// Highlight the nav link of the section currently on screen
const links = document.querySelectorAll("nav a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle("active", link.hash === "#" + entry.target.id)
      );
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

document.querySelectorAll("body > div[id]").forEach((section) => observer.observe(section));
