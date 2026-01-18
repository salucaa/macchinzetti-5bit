function hamburger() {
  const navbar = document.getElementById("myNavbar");
  const icon = document.querySelector(".hambourger_menu i");

  if (!navbar || !icon) return;

  const open = navbar.classList.toggle("responsive");

  icon.classList.toggle("fa-bars", !open);
  icon.classList.toggle("fa-xmark", open);
}
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".hambourger_menu");
  if (btn) btn.addEventListener("click", hamburger);
});
