
const params = new URLSearchParams(window.location.search);

const results = document.querySelector("#form-results");

const fields = [
    ["First Name", "first"],
    ["Last Name", "last"],
    ["Email Address", "email"],
    ["Phone Number", "phone"],
    ["City", "city"],
    ["Project Type", "service"],
    ["Project Details", "details"]
];

fields.forEach(([label, key]) => {
    const paragraph = document.createElement("p");
    const title = document.createElement("strong");

    title.textContent = `${label}: `;

    paragraph.append(
        title,
        params.get(key) || "Not provided"
    );

    results.appendChild(paragraph);
});
