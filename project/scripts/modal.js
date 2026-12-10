
const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalContent = document.querySelector("#modal-content");
const closeButton = document.querySelector("#close-modal");

export function showProjectModal(project) {
    modalTitle.textContent = project.name;

    modalContent.innerHTML = `
        <p><strong>Material:</strong> ${project.material}</p>
        <p><strong>Location:</strong> ${project.location}</p>
        <p><strong>Size:</strong> ${project.size} sq. ft.</p>
        <p>${project.description}</p>
    `;

    modal.showModal();
}

closeButton.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.close();
    }
});
