// Mobile navigation
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
});

// Footer dates
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    `Last Modified: ${document.lastModified}`;

// Retrieve form data
const params = new URLSearchParams(window.location.search);

document.querySelector("#firstname").textContent = params.get("firstname");
document.querySelector("#lastname").textContent = params.get("lastname");
document.querySelector("#email").textContent = params.get("email");
document.querySelector("#phone").textContent = params.get("phone");
document.querySelector("#business").textContent = params.get("business");
document.querySelector("#timestamp").textContent = params.get("timestamp");