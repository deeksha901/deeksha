// ====================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW =========
// ====================================================

const MY_NAME = "DEEKSHA";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO =
"Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/yourusername";

const LINKEDIN_URL = "https://linkedin.com/in/yourusername";

const SKILLS = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Git & GitHub",
    "VS Code",
    "REST APIs"
];

const HOBBIES = [
    "🏏 Cricket",
    "♟️ Chess",
    "🎨 Poster Design",
    "DRAWING",
    "🎵 Music"
];

const PROJECTS = [
    "Weather JSON Explorer | Fetched live weather data using JavaScript",
    "AI Study Buddy | Interactive prompt assistant powered by Groq API",
    "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// ====================================================
// DO NOT EDIT BELOW UNLESS YOU KNOW JAVASCRIPT
// ====================================================

document.documentElement.style.setProperty(
    "--accent",
    THEME_COLOR
);

document.documentElement.style.setProperty(
    "--bg",
    BACKGROUND_COLOR
);

document.documentElement.style.setProperty(
    "--card",
    CARD_COLOR
);

// Hero

document.getElementById("heroName").textContent =
    MY_NAME;

document.getElementById("heroBio").textContent =
    MY_BIO;

document.getElementById("branchBadge").textContent =
    MY_BRANCH;

// Footer

document.getElementById("footerName").textContent =
    MY_NAME;

document.getElementById("githubLink").href =
    GITHUB_URL;

document.getElementById("linkedinLink").href =
    LINKEDIN_URL;

// Skills

const skillsContainer =
document.getElementById("skillsContainer");

SKILLS.forEach(skill => {

    const card =
    document.createElement("div");

    card.className = "skill-card";

    card.textContent = skill;

    skillsContainer.appendChild(card);

});

// Projects

const projectsContainer =
document.getElementById("projectsContainer");

PROJECTS.forEach(project => {

    const parts =
    project.split("|");

    const title =
    parts[0]?.trim() || "Project";

    const description =
    parts[1]?.trim() || "";

    const card =
    document.createElement("div");

    card.className = "project-card";

    card.innerHTML = `
        <h3>${title}</h3>
        <p>${description}</p>
    `;

    projectsContainer.appendChild(card);

});

// Hobbies

const hobbiesContainer =
document.getElementById("hobbiesContainer");

function renderHobby(text) {

    const card =
    document.createElement("div");

    card.className =
    "hobby-card";

    card.textContent = text;

    hobbiesContainer.appendChild(card);
}

HOBBIES.forEach(renderHobby);

// Add Hobby

const hobbyInput =
document.getElementById("hobbyInput");

const addHobbyBtn =
document.getElementById("addHobbyBtn");

addHobbyBtn.addEventListener(
    "click",
    () => {

        const value =
        hobbyInput.value.trim();

        if (!value) return;

        renderHobby(value);

        hobbyInput.value = "";
    }
);

// Mobile Menu

const menuBtn =
document.getElementById("menuBtn");

const navLinks =
document.getElementById("navLinks");

menuBtn.addEventListener(
    "click",
    () => {

        navLinks.classList.toggle(
            "show"
        );
    }
);

// Close menu after clicking link

document
.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener(
        "click",
        () => {
            navLinks.classList.remove(
                "show"
            );
        }
    );

});