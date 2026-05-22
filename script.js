const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const revealNodes = document.querySelectorAll(".reveal");
const joinForm = document.querySelector("#join-form");
const joinEmail = "";

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 },
  );

  revealNodes.forEach((node) => revealObserver.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}

joinForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!joinEmail) {
    return;
  }

  const formData = new FormData(joinForm);
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const interest = String(formData.get("interest") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const subject = `Tokyo Hub II join request from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Focus area: ${interest}`,
    "",
    "Message:",
    message,
  ].join("\n");

  window.location.href =
    `mailto:${joinEmail}?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;
});
