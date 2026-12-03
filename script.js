// M‑Vision Optic — shop details
// WhatsApp number is international format, digits only.
const SHOP_WHATSAPP = "9613847119";
const INSTAGRAM_URL = "https://www.instagram.com/m_visionoptic/";

const whatsappUrl = (message = "Hello M-Vision Optic! I'd like to know more.") =>
  `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(message)}`;

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("whatsappMain").href = whatsappUrl();
document.getElementById("whatsappFloat").href = whatsappUrl();
document.getElementById("instagramLink").href = INSTAGRAM_URL;

document.querySelectorAll(".inquire").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.product;
    window.open(whatsappUrl(`Hello M-Vision Optic! I'm interested in ${name}. Could you share its availability and details?`), "_blank", "noopener");
  });
});

let activeFilter = "all";
const cards = [...document.querySelectorAll(".product-card")];
const search = document.getElementById("productSearch");
function updateProducts() {
  const term = search.value.trim().toLowerCase();
  cards.forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.name.toLowerCase().includes(term);
    card.style.display = matchesCategory && matchesSearch ? "" : "none";
  });
}
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    updateProducts();
  });
});
search.addEventListener("input", updateProducts);

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
