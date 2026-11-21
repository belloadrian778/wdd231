
/* WDD 231 - Chamber Home Page */

// Mobile Navigation
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

menuButton.addEventListener("click", () => {
    mainNav.classList.toggle("open");

    const isOpen = mainNav.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
});

// Footer
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    `Last Modified: ${document.lastModified}`;

// Company Spotlights
async function loadSpotlights() {
    const container = document.querySelector("#spotlight-cards");

    try {
        const response = await fetch("data/members.json");

        if (!response.ok) {
            throw new Error("Could not load members");
        }

        const members = await response.json();

        // Select Gold (3) and Silver (2) members
        const qualifiedMembers = members.filter(
            member => member.membership === 2 ||
                      member.membership === 3
        );

        // Shuffle members using Fisher-Yates algorithm
        for (let i = qualifiedMembers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [qualifiedMembers[i], qualifiedMembers[j]] =
                [qualifiedMembers[j], qualifiedMembers[i]];
        }

        // Display three random members
        const selectedMembers = qualifiedMembers.slice(0, 3);

        container.replaceChildren();

        selectedMembers.forEach(member => {
            const card = document.createElement("article");
            card.classList.add("spotlight-card");

            const membershipLevel =
                member.membership === 3 ? "Gold" : "Silver";

            const name = document.createElement("h3");
            name.textContent = member.name;

            const logo = document.createElement("img");
            logo.src = `images/${member.image}`;
            logo.alt = `${member.name} logo`;
            logo.loading = "lazy";
            logo.width = 150;
            logo.height = 100;

            const address = document.createElement("p");
            address.textContent = member.address;

            const phone = document.createElement("p");
            phone.textContent = member.phone;

            const membership = document.createElement("p");
            membership.textContent =
                `Membership: ${membershipLevel}`;

            const website = document.createElement("a");
            website.href = member.website;
            website.textContent = "Visit Website";
            website.target = "_blank";
            website.rel = "noopener noreferrer";

            card.append(
                name,
                logo,
                address,
                phone,
                membership,
                website
            );

            container.appendChild(card);
        });

    } catch (error) {
        console.error("Spotlight error:", error);
        container.textContent =
            "Unable to load featured businesses.";
    }
}

// Weather API - American Fork, Utah
const apiKey = "37e399088ca8990761f194e84e2e4fa2";
const latitude = 40.3769;
const longitude = -111.7958;

async function loadWeather() {
    const currentTemp = document.querySelector("#current-temp");
    const description = document.querySelector("#weather-description");
    const forecastContainer = document.querySelector("#forecast-data");

    try {
        const currentURL =
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=imperial`;

        const forecastURL =
            `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=imperial`;

        const [currentResponse, forecastResponse] =
            await Promise.all([
                fetch(currentURL),
                fetch(forecastURL)
            ]);

        if (!currentResponse.ok || !forecastResponse.ok) {
            throw new Error(
                `Weather API error: current ${currentResponse.status}, forecast ${forecastResponse.status}`
            );
        }

        const currentData = await currentResponse.json();
        const forecastData = await forecastResponse.json();

        // Current temperature and description
        currentTemp.textContent =
            `${Math.round(currentData.main.temp)}°F`;

        description.textContent =
            currentData.weather[0].description;

        // Convert timestamps to local dates in American Fork
        const timezone = forecastData.city.timezone;

        const localDate = timestamp =>
            new Date((timestamp + timezone) * 1000)
                .toISOString()
                .slice(0, 10);

        const today = localDate(Date.now() / 1000);

        // Group forecast data by day
        const dailyForecasts = new Map();

        forecastData.list.forEach(item => {
            const day = localDate(item.dt);

            if (day > today) {
                if (!dailyForecasts.has(day)) {
                    dailyForecasts.set(day, []);
                }

                dailyForecasts.get(day).push(item);
            }
        });

        forecastContainer.replaceChildren();

        // Display the next three days
        [...dailyForecasts.entries()]
            .slice(0, 3)
            .forEach(([day, entries]) => {
                // Select the forecast closest to noon
                const midday = entries.reduce((best, item) => {
                    const hour = new Date(
                        (item.dt + timezone) * 1000
                    ).getUTCHours();

                    const bestHour = new Date(
                        (best.dt + timezone) * 1000
                    ).getUTCHours();

                    return Math.abs(hour - 12) <
                           Math.abs(bestHour - 12)
                        ? item
                        : best;
                });

                const paragraph = document.createElement("p");

                const date = new Date(`${day}T12:00:00Z`);

                const label = date.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                    timeZone: "UTC"
                });

                paragraph.textContent =
                    `${label}: ${Math.round(midday.main.temp)}°F`;

                forecastContainer.appendChild(paragraph);
            });

    } catch (error) {
        console.error("Weather error:", error);

        currentTemp.textContent = "Weather unavailable";
        description.textContent = "Please try again later.";
        forecastContainer.textContent =
            "Forecast unavailable";
    }
}

// Initialize Home Page
loadSpotlights();
loadWeather();
