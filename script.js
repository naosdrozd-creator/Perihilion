console.log("Let's shoot some asteroids!");

const simulationButtons = [
    { id: "solarSystem", label: "Open Solar System Simulation", url:"https://near-earth-watchtower.lovable.app/simulation"},
    { id: "milkyWay", label: "Milky Way Simulation", url:"https://near-earth-watchtower.lovable.app/galaxy"},
    { id: "galaxyCluster", label: "Galaxy Cluster Simulation", url:"https://near-earth-watchtower.lovable.app/galaxies"},
];

// Button click event handlers

const statusEl = document.getElementById("status");
let statusTimer;

function showStatus(message) {
    if (statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.add("is-visible");
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
        statusEl.classList.remove("is-visible");
    }, 3500);
}

document.addEventListener("visibilitychange", () => {
    if (!document.hidden && statusEl) {
        clearTimeout(statusTimer);
        statusEl.classList.remove("is-visible");
        statusEl.textContent = "";
       }
    });

    simulationButtons.forEach(buttonInfo => {
        const btn = document.getElementById(buttonInfo.id);
        if (!btn || !buttonInfo.url) return;
        btn.addEventListener("click", () => {
            showStatus(`Opening ${buttonInfo.label}...`);
            window.open(buttonInfo.url, "_blank", "noopener,noreferrer");
        });
    });

