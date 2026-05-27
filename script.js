const header = document.querySelector("[data-header]");
const brand = document.querySelector("[data-brand]");
const brandImage = brand.querySelector(".brand-image");
const menu = document.querySelector("[data-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const form = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

function syncHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

brandImage.addEventListener("load", () => {
  brand.classList.add("has-logo");
});

brandImage.addEventListener("error", () => {
  brand.classList.remove("has-logo");
});

if (brandImage.complete && brandImage.naturalWidth > 0) {
  brand.classList.add("has-logo");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("is-open");
  header.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("is-open");
    header.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Mensagem registrada. O envio real pode ser conectado ao e-mail oficial do Grupo FK.";
  form.reset();
});
