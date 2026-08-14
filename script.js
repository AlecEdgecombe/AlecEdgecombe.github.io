"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.getElementById("menu-button");
  const navigationLinks = document.getElementById("navigation-links");
  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear().toString();
  }

  if (!menuButton || !navigationLinks) {
    return;
  }

  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    navigationLinks.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  function openMenu() {
    menuButton.setAttribute("aria-expanded", "true");
    navigationLinks.classList.add("is-open");
    document.body.classList.add("menu-open");
  }

  menuButton.addEventListener("click", () => {
    const menuIsOpen =
      menuButton.getAttribute("aria-expanded") === "true";

    if (menuIsOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navigationLinks.addEventListener("click", (event) => {
    const clickedElement = event.target;

    if (clickedElement instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 900) {
      closeMenu();
    }
  });
});