import { places } from "../data/places.mjs";

// Navigation menu
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
});

// Footer information
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    `Last Modification: ${document.lastModified}`;

// Display attraction cards
const container = document.querySelector("#discover-cards");

places.forEach((place, index) => {
    const card = document.createElement("section");

    card.classList.add("discover-card");
    card.style.gridArea = `card${index + 1}`;

    card.innerHTML = `
        <h2>${place.name}</h2>

        <figure>
            <img src="${place.image}"
                 alt="${place.name}"
                 width="300"
                 height="200"
                 loading="lazy">
        </figure>

        <address>${place.address}</address>

        <p>${place.description}</p>

        <button type="button">Learn More</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
        window.location.href = place.url;
    });

    container.appendChild(card);
});

// Last visit message
const visitMessage = document.querySelector("#visit-message");

const lastVisit = localStorage.getItem("discoverLastVisit");
const currentVisit = Date.now();

const millisecondsPerDay = 1000 * 60 * 60 * 24;

if (!lastVisit) {
    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const timeDifference = currentVisit - Number(lastVisit);
    const days = Math.floor(timeDifference / millisecondsPerDay);

    if (days < 1) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
        visitMessage.textContent =
            `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
    }
}

localStorage.setItem("discoverLastVisit", currentVisit);