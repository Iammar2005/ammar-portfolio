const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const year = document.querySelector("#year");
const revealElements = document.querySelectorAll(".reveal");

if (year) {
  year.textContent = new Date().getFullYear();
}

function closeMenu() {
  menuButton?.classList.remove("active");
  navLinks?.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Öppna meny");
}

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.classList.toggle("active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");
});

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);

const quote = document.querySelector("#quote");
const treatments = [
  ["handtvätt", [350, 450, 550], "Avfettning, handtvätt, fälgrengöring och torkning."],
  ["invändig rekond", [1290, 1590, 1890], "Dammsugning, klädseltvätt och rengöring av paneler."],
  ["helrekond", [2490, 2990, 3490], "Handtvätt, invändig rekond, polering och vaxning."]
];

function updateQuote() {
  const size = document.querySelector("#car");
  const prices = treatments.map(([, amounts]) =>
    amounts[size.value].toLocaleString("sv-SE") + " kr"
  );
  quote.querySelectorAll("b").forEach((label, index) => {
    label.textContent = prices[index];
  });
  const selected = quote.elements.service.value;
  const [name, , description] = treatments[selected];
  const car = size.selectedOptions[0].textContent.toLowerCase();
  document.querySelector("#includes").textContent = description;
  document.querySelector("#sum").textContent = prices[selected];
  document.querySelector("#request").textContent =
    "Hej! Jag vill boka " + name + " för en " + car + " till priset " +
    prices[selected] + ". Vilka tider har ni lediga?";
}

quote.addEventListener("change", updateQuote);
window.addEventListener("pageshow", updateQuote);
updateQuote();

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  });
  revealElements.forEach((element) => {
    element.classList.add("waiting");
    observer.observe(element);
  });
}
