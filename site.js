const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const mobileLayout = window.matchMedia("(max-width: 760px)");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.hidden = false;
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});
mobileLayout.addEventListener("change", closeMenu);

const toolsStrip = document.querySelector(".tools-strip");
const toolWindows = toolsStrip.querySelectorAll(".tools-window");
const toolMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");

for (const viewport of toolWindows) {
  const original = viewport.querySelector(".tools-row");
  const repeat = original.cloneNode(true);
  repeat.setAttribute("aria-hidden", "true");
  repeat.setAttribute("data-repeat", "");
  // A second repeat keeps the full viewport covered at the loop boundary.
  original.after(repeat, repeat.cloneNode(true));
  viewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" && toolMotion.matches) viewport.focus({ preventScroll: true });
  });
  viewport.addEventListener("blur", () => {
    if (toolMotion.matches) viewport.scrollLeft = 0;
  });
}

function syncToolMotion() {
  toolsStrip.toggleAttribute("data-marquee", toolMotion.matches);
  for (const viewport of toolWindows) viewport.scrollLeft = 0;
}

toolMotion.addEventListener("change", syncToolMotion);
syncToolMotion();

const form = document.querySelector("#project-form");
const serviceField = form.elements.namedItem("service");
const formAction = document.querySelector("#form-action");
const formActionText = document.querySelector("#form-action-text");
const formHelp = document.querySelector("#form-help");
const status = document.querySelector("#form-status");
const contact = window.ajContact ?? {};
const email = /^[a-z\d._+-]+@[a-z\d.-]+\.[a-z]{2,}$/i.test(contact.email) ? contact.email : "";
const whatsapp = /^[1-9]\d{7,14}$/.test(contact.whatsapp) ? contact.whatsapp : "";
const contactLinks = document.querySelector("#contact-links");

function addContactLink(href, label) {
  const link = document.createElement("a");
  link.href = href;
  link.textContent = label;
  contactLinks.append(link);
  contactLinks.hidden = false;
}

if (email) addContactLink("mailto:" + email, email);
if (whatsapp) addContactLink("https://wa.me/" + whatsapp, "Message us on WhatsApp");

if (whatsapp) {
  formActionText.textContent = "Continue to WhatsApp";
  formHelp.textContent = "Review and send your message in WhatsApp.";
} else if (email) {
  formActionText.textContent = "Open email draft";
  formHelp.textContent = "Review and send your message in your email app.";
}

for (const link of document.querySelectorAll("[data-service]")) {
  link.addEventListener("click", () => {
    serviceField.value = link.dataset.service;
  });
}

formAction.disabled = false;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const subject = "Project inquiry: " + fields.get("service");
  const details = [
    "Name: " + fields.get("name").trim(),
    "Email: " + fields.get("email").trim(),
    "Service: " + fields.get("service"),
    "",
    fields.get("details").trim(),
  ].join("\n");

  if (whatsapp) {
    window.location.href = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(subject + "\n\n" + details);
    return;
  }
  if (email) {
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(details);
    return;
  }

  const file = new Blob([subject + "\n\n" + details + "\n"], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const download = document.createElement("a");
  download.href = url;
  download.download = "aj-project-brief.txt";
  document.body.append(download);
  download.click();
  download.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Your project brief is ready to download.";
});

document.querySelector("#year").textContent = new Date().getFullYear();
