const kannadaColors = [
    { name: "ಕೆಂಪು", hex: "#E53935", description: "ಸೇಬು ಹಣ್ಣಿನ ಬಣ್ಣ ಕೆಂಪು." },
    { name: "ನೀಲಿ", hex: "#2878D0", description: "ಆಕಾಶದ ಬಣ್ಣ ನೀಲಿ." },
    { name: "ಹಸಿರು", hex: "#2E9D50", description: "ಎಲೆಗಳ ಬಣ್ಣ ಹಸಿರು." },
    { name: "ಹಳದಿ", hex: "#F5C928", description: "ಸೂರ್ಯಕಾಂತಿ ಹೂವಿನ ಬಣ್ಣ ಹಳದಿ." },
    { name: "ಕಿತ್ತಳೆ", hex: "#F28C28", description: "ಕಿತ್ತಳೆ ಹಣ್ಣಿನ ಬಣ್ಣ ಕಿತ್ತಳೆ." },
    { name: "ನೇರಳೆ", hex: "#8846B8", description: "ಕೆಲವು ಹೂಗಳ ಬಣ್ಣ ನೇರಳೆ." },
    { name: "ಗುಲಾಬಿ", hex: "#E978A8", description: "ಗುಲಾಬಿ ಒಂದು ಸುಂದರವಾದ ಮೃದುವಾದ ಬಣ್ಣ." },
    { name: "ಕಪ್ಪು", hex: "#222222", description: "ಕಪ್ಪು ಒಂದು ಗಾಢವಾದ ಬಣ್ಣ." },
    { name: "ಬಿಳಿ", hex: "#FFFFFF", description: "ಮೋಡಗಳ ಬಣ್ಣ ಬಿಳಿ." },
    { name: "ಕಂದು", hex: "#865333", description: "ಮರದ ಕಾಂಡದ ಬಣ್ಣ ಕಂದು." },
    { name: "ಬೂದು", hex: "#808080", description: "ಕೆಲವು ಕಲ್ಲುಗಳ ಬಣ್ಣ ಬೂದು." },
    { name: "ಸಯಾನ್", hex: "#00BCD4", description: "ಸಯಾನ್ ನೀಲಿ ಮತ್ತು ಹಸಿರು ಮಿಶ್ರಿತ ಬಣ್ಣ." },
    { name: "ಮಜೆಂಟಾ", hex: "#E0008A", description: "ಮಜೆಂಟಾ ಗುಲಾಬಿ ಮತ್ತು ನೇರಳೆ ಮಿಶ್ರಿತ ಬಣ್ಣ." },
    { name: "ಗಾಢ ನೀಲಿ", hex: "#142B5F", description: "ಗಾಢ ನೀಲಿ ಒಂದು ಆಳವಾದ ನೀಲಿ ಬಣ್ಣ." },
    { name: "ಲೈಮ್ ಹಸಿರು", hex: "#84CC16", description: "ಲೈಮ್ ಹಸಿರು ಪ್ರಕಾಶಮಾನವಾದ ಹಸಿರು ಬಣ್ಣ." },
    { name: "ಟೀಲ್", hex: "#008C8C", description: "ಟೀಲ್ ನೀಲಿ ಮತ್ತು ಹಸಿರು ಮಿಶ್ರಿತ ಬಣ್ಣ." },
    { name: "ಚಿನ್ನದ ಬಣ್ಣ", hex: "#D4A017", description: "ಚಿನ್ನದ ಬಣ್ಣ ಹಳದಿಯ ಸುಂದರವಾದ ಛಾಯೆ." },
    { name: "ಮರೂನ್", hex: "#800000", description: "ಮರೂನ್ ಒಂದು ಗಾಢ ಕೆಂಪು ಬಣ್ಣ." },
    { name: "ಬೆಜ್", hex: "#D8C3A5", description: "ಬೆಜ್ ತಿಳಿ ಕಂದು ಬಣ್ಣ." },
    { name: "ಬೆಳ್ಳಿ ಬಣ್ಣ", hex: "#C0C0C0", description: "ಬೆಳ್ಳಿ ಬಣ್ಣ ಹೊಳೆಯುವ ಬೂದು ಬಣ್ಣ." }
];

let currentColor = -1;
let voicePlaying = false;
let currentColorAudio = null;

const colorDisplay = document.getElementById("colorDisplay");
const colorName = document.getElementById("colorName");
const colorDescription = document.getElementById("colorDescription");
const colorCount = document.getElementById("colorCount");
const colorGrid = document.getElementById("kannadaColorGrid");
const progressFill = document.getElementById("colorProgressFill");
const progress = document.getElementById("colorProgress");
const previous = document.getElementById("previousColor");
const next = document.getElementById("nextColor");

progress.setAttribute("aria-valuemax", kannadaColors.length);

function setSelectionLocked(locked) {
    voicePlaying = locked;

    document.querySelectorAll(".kn-color-choice").forEach(button => {
        button.disabled = locked;
    });

    previous.disabled = locked || currentColor <= 0;
    next.disabled = locked || currentColor >= kannadaColors.length - 1;

    previous.setAttribute("aria-disabled", String(previous.disabled));
    next.setAttribute("aria-disabled", String(next.disabled));
}

function speakColor(index) {
    if (currentColorAudio) {
        currentColorAudio.pause();
        currentColorAudio.currentTime = 0;
    }

    const audio = new Audio(`/static/audio/colors/${index + 1}.mp3`);
    currentColorAudio = audio;
    audio.volume = 0.85;

    audio.onended = () => setSelectionLocked(false);

    audio.onerror = () => {
        setSelectionLocked(false);
        colorCount.textContent = "ಧ್ವನಿ ಪ್ಲೇ ಆಗಲಿಲ್ಲ";
    };

    setSelectionLocked(true);

    audio.play().catch(() => {
        setSelectionLocked(false);
        colorCount.textContent = "ಧ್ವನಿ ಪ್ಲೇ ಆಗಲಿಲ್ಲ";
    });
}

function showColor(index) {
    if (voicePlaying || index < 0 || index >= kannadaColors.length) return;

    currentColor = index;
    const color = kannadaColors[index];

    colorDisplay.style.backgroundColor = color.hex;
    colorDisplay.style.border = color.hex === "#FFFFFF"
        ? "2px solid #b9c3d3"
        : "none";

    colorDisplay.setAttribute("aria-label", color.name);
    colorName.textContent = color.name;
    colorDescription.textContent = color.description;
    colorCount.textContent = `ಬಣ್ಣ ${index + 1} / ${kannadaColors.length}`;

    progressFill.style.width =
        `${((index + 1) / kannadaColors.length) * 100}%`;

    progress.setAttribute("aria-valuenow", index + 1);

    document.querySelectorAll(".kn-color-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
        button.classList.toggle("selected", i === index);
    });

    setSelectionLocked(true);
    speakColor(index);
}

kannadaColors.forEach((color, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "color-choice kn-color-choice";
    button.textContent = color.name;
    button.title = color.name;
    button.style.backgroundColor = color.hex;

    button.style.color = [
        "ಹಳದಿ", "ಬಿಳಿ", "ಬೆಜ್", "ಲೈಮ್ ಹಸಿರು",
        "ಚಿನ್ನದ ಬಣ್ಣ", "ಬೂದು", "ಸಯಾನ್", "ಬೆಳ್ಳಿ ಬಣ್ಣ"
    ].includes(color.name) ? "#222222" : "#FFFFFF";

    button.style.border = color.hex === "#FFFFFF"
        ? "2px solid #b9c3d3"
        : "none";

    button.setAttribute("aria-label", color.name);
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => showColor(index));
    colorGrid.appendChild(button);
});

previous.addEventListener("click", () => {
    if (currentColor > 0) showColor(currentColor - 1);
});

next.addEventListener("click", () => {
    if (currentColor < kannadaColors.length - 1) showColor(currentColor + 1);
});

colorDisplay.style.backgroundColor = "transparent";
colorDisplay.style.border = "2px dashed #b9c3d3";
colorName.textContent = "ಬಣ್ಣವನ್ನು ಆಯ್ಕೆಮಾಡಿ";
colorDescription.textContent = "ಕಲಿಯಲು ಕೆಳಗಿನ ಯಾವುದೇ ಬಣ್ಣವನ್ನು ಆಯ್ಕೆಮಾಡಿ.";
colorCount.textContent = "ಯಾವುದೇ ಬಣ್ಣವನ್ನು ಆಯ್ಕೆಮಾಡಿಲ್ಲ";

progressFill.style.width = "0%";
progress.setAttribute("aria-valuenow", 0);

previous.disabled = true;
next.disabled = true;
