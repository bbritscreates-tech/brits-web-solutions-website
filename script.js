const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "✕" : "☰";
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    }),
  );
}
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-category]");
filterButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      card.style.display =
        filter === "all" || card.dataset.category.split(" ").includes(filter)
          ? ""
          : "none";
    });
  }),
);
const pricingButtons = document.querySelectorAll("[data-billing]");
const prices = document.querySelectorAll("[data-monthly][data-yearly]");
const saveNote = document.querySelector(".save-note");
pricingButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    pricingButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const mode = btn.dataset.billing;
    prices.forEach((el) => {
      const amount = mode === "yearly" ? el.dataset.yearly : el.dataset.monthly;
      const small = el.querySelector("small");
      if (el.firstChild) el.firstChild.nodeValue = amount + " ";
      if (small)
        small.textContent =
          mode === "yearly" ? "/ month, billed yearly" : "/ month";
    });
    document
      .querySelectorAll("[data-annual]")
      .forEach(
        (el) => (el.textContent = mode === "yearly" ? el.dataset.annual : ""),
      );
    if (saveNote)
      saveNote.textContent =
        mode === "yearly"
          ? "Yearly plans are billed annually. Savings are shown where applicable."
          : "Choose monthly billing for flexible ongoing support.";
  }),
);
const year = document.querySelector("[data-current-year]");
if (year) year.textContent = new Date().getFullYear();
// Primary navigation state: page links reflect the current page, while Contact
// only becomes active when the home page's contact section is actually selected.
(() => {
  const current = (
    location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();
  const nav = document.querySelector(".nav-links");
  if (!nav) return;
  const links = [...nav.querySelectorAll("a[href]")].filter(
    (link) => !link.classList.contains("nav-quote"),
  );
  const contactLink = links.find((link) =>
    (link.getAttribute("href") || "").toLowerCase().endsWith("#contact"),
  );
  const homeContact = document.querySelector("#contact");
  const isHome = current === "" || current === "index.html";

  function activate(link) {
    links.forEach((item) => {
      const selected = item === link;
      item.classList.toggle("active", selected);
      if (selected)
        item.setAttribute(
          "aria-current",
          item === contactLink ? "location" : "page",
        );
      else item.removeAttribute("aria-current");
    });
  }
  function activatePage() {
    const pageLink = links.find((link) => {
      const raw = (link.getAttribute("href") || "").toLowerCase();
      if (raw.includes("#")) return false;
      const target = raw.split("/").pop();
      return (
        target === current ||
        (current.startsWith("project-") && target === "portfolio.html")
      );
    });
    if (pageLink) activate(pageLink);
  }

  if (isHome && contactLink && homeContact) {
    const hashTargetsContact = location.hash.toLowerCase() === "#contact";
    if (hashTargetsContact) {
      activate(contactLink);
    } else {
      activatePage();
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry && entry.isIntersecting) {
            activate(contactLink);
          } else activatePage();
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
      );
      observer.observe(homeContact);
    }
    window.addEventListener("hashchange", () => {
      if (location.hash.toLowerCase() === "#contact") activate(contactLink);
      else activatePage();
    });
  } else {
    activatePage();
  }
})();
