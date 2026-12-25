/* -----------------------------------------
  Current year in footer
 ---------------------------------------- */

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* -----------------------------------------
  Header: solid background once scrolled
 ---------------------------------------- */

const header = document.getElementById("siteHeader");
const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* -----------------------------------------
  Mobile navigation
 ---------------------------------------- */

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

const setNav = (open) => {
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navMenu.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
};

navToggle.addEventListener("click", () => {
  setNav(navToggle.getAttribute("aria-expanded") !== "true");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNav(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setNav(false);
});

/* -----------------------------------------
  Active section highlight in nav
 ---------------------------------------- */

const navLinks = [...document.querySelectorAll(".nav__link")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle(
            "is-active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => sectionObserver.observe(s));
}

/* -----------------------------------------
  Copy email
 ---------------------------------------- */

const copyBtn = document.getElementById("copyEmail");
if (copyBtn && navigator.clipboard) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      copyBtn.textContent = "Copied";
      copyBtn.classList.add("is-copied");
      setTimeout(() => {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("is-copied");
      }, 1800);
    } catch {
      /* Clipboard blocked: the mailto link still works. */
    }
  });
} else if (copyBtn) {
  copyBtn.hidden = true;
}

/* -----------------------------------------
  Scroll reveal
 ---------------------------------------- */

window.revealReady = true;
const revealEls = document.querySelectorAll(".reveal");
const showAll = () => revealEls.forEach((el) => el.classList.add("is-visible"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
  // Printing should never show hidden content.
  window.addEventListener("beforeprint", showAll);
} else {
  showAll();
}
