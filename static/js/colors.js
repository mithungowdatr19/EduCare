const colors = [
    {name:"Red", hex:"#E53935", description:"Red is the color of an apple."},
    {name:"Blue", hex:"#2878D0", description:"Blue is the color of the sky."},
    {name:"Green", hex:"#2E9D50", description:"Green is the color of leaves."},
    {name:"Yellow", hex:"#F5C928", description:"Yellow is the color of a sunflower."},
    {name:"Orange", hex:"#F28C28", description:"Orange is the color of an orange fruit."},
    {name:"Purple", hex:"#8846B8", description:"Purple is the color of some flowers."},
    {name:"Pink", hex:"#E978A8", description:"Pink is a soft and bright color."},
    {name:"Black", hex:"#222222", description:"Black is a dark color."},
    {name:"White", hex:"#FFFFFF", description:"White is the color of clouds."},
    {name:"Brown", hex:"#865333", description:"Brown is the color of tree trunks."},
    {name:"Gray", hex:"#808080", description:"Gray is the color of many stones."},
    {name:"Cyan", hex:"#00BCD4", description:"Cyan is a bright blue-green color."},
    {name:"Magenta", hex:"#E0008A", description:"Magenta is a bright pink-purple color."},
    {name:"Navy Blue", hex:"#142B5F", description:"Navy blue is a deep shade of blue."},
    {name:"Lime", hex:"#84CC16", description:"Lime is a bright yellow-green color."},
    {name:"Teal", hex:"#008C8C", description:"Teal is a mix of blue and green."},
    {name:"Gold", hex:"#D4A017", description:"Gold is a rich golden yellow color."},
    {name:"Maroon", hex:"#800000", description:"Maroon is a deep red color."},
    {name:"Beige", hex:"#D8C3A5", description:"Beige is a light sandy color."},
    {name:"Silver", hex:"#C0C0C0", description:"Silver is a shiny gray color."}
];

let currentColor = 0;

const colorDisplay = document.getElementById("colorDisplay");
const colorName = document.getElementById("colorName");
const colorDescription = document.getElementById("colorDescription");
const colorCount = document.getElementById("colorCount");
const colorGrid = document.getElementById("colorGrid");
const progressFill = document.getElementById("colorProgressFill");
const progress = document.getElementById("colorProgress");
progress.setAttribute("aria-valuemax", colors.length);
const previous = document.getElementById("previousColor");
const next = document.getElementById("nextColor");


let voicePlaying = false;

async function recordColorProgress(index) {
    try {
        const response = await fetch("/api/lesson-progress/item", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({
                language: "english",
                category: "colors",
                item_key: String(index)
            })
        });

        if (!response.ok) {
            console.error("Could not save color progress:", response.status);
        }
    } catch (error) {
        console.error("Color progress network error:", error);
    }
}

function setSelectionLocked(locked) {
    voicePlaying = locked;

    document.querySelectorAll(".color-choice").forEach(button => {
        button.disabled = locked;
    });

    previous.disabled = locked || currentColor === 0;
    next.disabled = locked || currentColor === colors.length - 1;

    previous.setAttribute("aria-disabled", String(previous.disabled));
    next.setAttribute("aria-disabled", String(next.disabled));
}

function showColor(index) {
    if (voicePlaying || index < 0 || index >= colors.length) return;

    currentColor = index;
    recordColorProgress(index);
    const color = colors[index];

    colorDisplay.style.backgroundColor = color.hex;
    colorDisplay.style.border = color.name === "White"
        ? "2px solid #b9c3d3" : "none";

    colorDisplay.setAttribute("aria-label", color.name);
    colorName.textContent = color.name;
    colorDescription.textContent = color.description;
    colorCount.textContent = `Color ${index + 1} of ${colors.length}`;

    progressFill.style.width = `${((index + 1) / colors.length) * 100}%`;
    progress.setAttribute("aria-valuenow", index + 1);

    document.querySelectorAll(".color-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
        button.classList.toggle("selected", i === index);
    });

    setSelectionLocked(true);
    speakColor(index);
}

function speakColor(index) {
    if (!("speechSynthesis" in window)) {
        setSelectionLocked(false);
        return;
    }

    const speech = new SpeechSynthesisUtterance(
        `${colors[index].name}. ${colors[index].description}`
    );

    speech.lang = "en-IN";
    speech.rate = 0.8;

    speech.onend = () => {
        setSelectionLocked(false);
    };

    speech.onerror = () => {
        setSelectionLocked(false);
    };

    window.speechSynthesis.speak(speech);
}

colors.forEach((color, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "color-choice";
    button.textContent = color.name;
    button.title = color.name;
    button.style.backgroundColor = color.hex;
    button.style.color = ["Yellow", "White", "Beige", "Lime", "Gold", "Gray", "Cyan", "Silver"].includes(color.name) ? "#222222" : "#FFFFFF";
    button.style.border = color.name === "White"
        ? "2px solid #b9c3d3" : "none";
    button.setAttribute("aria-label", color.name);
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => showColor(index));
    colorGrid.appendChild(button);
});

previous.addEventListener("click", () => {
    if (currentColor > 0) showColor(currentColor - 1);
});

next.addEventListener("click", () => {
    if (currentColor < colors.length - 1) showColor(currentColor + 1);
});


colorDisplay.style.backgroundColor = "transparent";
colorDisplay.style.border = "2px dashed #b9c3d3";
colorName.textContent = "Choose a Color";
colorDescription.textContent = "Select any color below to start learning.";
colorCount.textContent = "No color selected";
progressFill.style.width = "0%";
progress.setAttribute("aria-valuenow", 0);
previous.disabled = true;
next.disabled = true;
