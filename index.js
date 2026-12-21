function openMenu() {
  document.body.classList.add("menu--open");
}

function closeMenu() {
  document.body.classList.remove("menu--open");
}

window.matchMedia("(max-width: 600px)").addEventListener("change", (e) => {
  if (!e.matches) {
    closeMenu();
  }
}); 