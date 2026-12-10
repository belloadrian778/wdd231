
import { showProjectModal } from "./modal.js";

const grid = document.querySelector("#project-grid");
const filter = document.querySelector("#material-filter");
const status = document.querySelector("#project-status");

const images = [
    "classic-cedar-deck.webp",
    "modern-composite-deck.webp",
    "glass-railing-deck.webp",
    "lakeside-wood-deck.webp",
    "outdoor-kitchen-deck.webp",
    "sunset-cedar-deck.webp",
    "rooftop-lounge-deck.webp",
    "poolside-deck.webp",
    "multi-level-deck.webp",
    "compact-urban-deck.webp",
    "garden-pergola-deck.webp",
    "modern-white-deck.webp",
    "outdoor-dining-deck.webp",
    "hero.webp",
    "premium-outdoor-retreat.webp"
];

let projects = [];

async function getProjects() {
    try {
        const response = await fetch("data/projects.json");

        if (!response.ok) {
            throw new Error("Unable to load project data.");
        }

        projects = await response.json();

        filter.value = localStorage.getItem("deckMaterial") || "all";

        filterProjects();

    } catch (error) {
        console.error(error);
        status.textContent = "Unable to load projects. Please try again.";
    }
}

function displayProjects(items) {
    grid.innerHTML = "";

    status.textContent = `${items.length} deck designs found.`;

    items.forEach(project => {
        const card = document.createElement("article");
        card.classList.add("project-card");

        card.innerHTML = `
            <img src="images/${images[project.id - 1]}"
                alt="Illustration of ${project.name}"
                loading="lazy"
                width="${project.id === 14 ? 1200 : 480}"
                height="${project.id === 14 ? 675 : 360}">

            <div class="project-card-content">
                <h3>${project.name}</h3>
                <p><strong>Material:</strong> ${project.material}</p>
                <p><strong>Location:</strong> ${project.location}</p>
                <p><strong>Size:</strong> ${project.size} sq. ft.</p>
                <p>${project.description}</p>

                <button class="button" type="button">
                    View Details
                </button>
            </div>
        `;

        card.querySelector("button").addEventListener("click", () => {
            showProjectModal(project);
        });

        grid.appendChild(card);
    });
}

function filterProjects() {
    const selected = filter.value;

    const filtered = selected === "all"
        ? projects
        : projects.filter(project => project.material === selected);

    displayProjects(filtered);
}

filter.addEventListener("change", () => {
    localStorage.setItem("deckMaterial", filter.value);
    filterProjects();
});

getProjects();
