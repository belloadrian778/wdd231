/* Tablet */

@media (min-width: 600px) {
    .service-grid,
    .project-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .contact-grid {
        grid-template-columns: 1fr 1.5fr;
    }
}