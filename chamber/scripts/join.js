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

// Form timestamp
document.querySelector("#timestamp").value =
    new Date().toISOString();

// Membership modals
const levels = ["np", "bronze", "silver", "gold"];

levels.forEach(level => {
    const button = document.querySelector(`#${level}-button`);
    const modal = document.querySelector(`#${level}-modal`);

    button.addEventListener("click", () => {
        modal.showModal();
    });

    modal.querySelector(".close-modal").addEventListener("click", () => {
        modal.close();
    });
});