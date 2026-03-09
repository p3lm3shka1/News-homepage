const burgerMenu = document.querySelector(".burger__menu");
const burgerBtn = document.getElementById("burger");
const burgerIcon = document.getElementById("burgerIcon");
const menu = document.getElementById("menu");
const overlay = document.getElementById("overlay");

const openIcon = "./assets/images/icon-menu.svg";
const closeIcon = "./assets/images/icon-menu-close.svg";

function openMenu() {
  burgerMenu.classList.add("is-open");
  burgerBtn.setAttribute("aria-expanded", "true");
  menu.setAttribute("aria-hidden", "false");
  burgerIcon.src = closeIcon;
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  burgerMenu.classList.remove("is-open");
  burgerBtn.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-hidden", "true");
  burgerIcon.src = openIcon;
  document.body.style.overflow = "";
}

burgerBtn.addEventListener("click", () => {
  burgerMenu.classList.contains("is-open") ? closeMenu() : openMenu();
});

overlay.addEventListener("click", closeMenu);
