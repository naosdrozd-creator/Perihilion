console.log("Let's shoot some asteroids!");

const simulationButtons = [
    { id: "dataExplorer", label: "Astronomy Data Explorer", url:"https://near-earth-watchtower.lovable.app/"},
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

const LY_PER_UNIT = {
   au: 63241.08,
};

const input = document.getElementById("input");
const unitSelect = document.getElementById("unit-select");
const convertBtn = document.getElementById("convert-button");
const resultOutput = document.getElementById(id=result);

convertBtn.addEventListener("click", () => {
    const lyInput = Number(input.value);
    const unit = unitSelect.value;

    const converted = ly / LY_PER_UNIT[unit];
    resultOutput.textContent = `${converted} ${unit}`;
});

