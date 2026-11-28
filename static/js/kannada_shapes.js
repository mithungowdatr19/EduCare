const kannadaShapes = [
    {
        name: "ವೃತ್ತ",
        className: "shape-circle",
        description: "ವೃತ್ತವು ದುಂಡಗಿನ ಆಕಾರವಾಗಿದೆ. ಇದಕ್ಕೆ ಮೂಲೆಗಳಿಲ್ಲ."
    },
    {
        name: "ಚೌಕ",
        className: "shape-square",
        description: "ಚೌಕಕ್ಕೆ ನಾಲ್ಕು ಸಮಾನ ಬದಿಗಳಿವೆ."
    },
    {
        name: "ತ್ರಿಭುಜ",
        className: "shape-triangle",
        description: "ತ್ರಿಭುಜಕ್ಕೆ ಮೂರು ಬದಿಗಳಿವೆ."
    },
    {
        name: "ಆಯತ",
        className: "shape-rectangle",
        description: "ಆಯತಕ್ಕೆ ನಾಲ್ಕು ಬದಿಗಳಿವೆ."
    },
    {
        name: "ಅಂಡಾಕಾರ",
        className: "shape-oval",
        description: "ಅಂಡಾಕಾರವು ಉದ್ದವಾದ ವೃತ್ತದಂತೆ ಕಾಣುತ್ತದೆ."
    },
    {
        name: "ನಕ್ಷತ್ರ",
        className: "shape-star",
        description: "ನಕ್ಷತ್ರಕ್ಕೆ ಐದು ಮೊನೆಗಳಿವೆ."
    },
    {
        name: "ವಜ್ರಾಕಾರ",
        className: "shape-diamond",
        description: "ವಜ್ರಾಕಾರವು ಓರೆಯಾದ ಚೌಕದಂತೆ ಕಾಣುತ್ತದೆ."
    },
    {
        name: "ಹೃದಯಾಕಾರ",
        className: "shape-heart",
        description: "ಹೃದಯವು ಪ್ರೀತಿಯ ಸಂಕೇತವಾಗಿದೆ."
    },
    {
        name: "ಪಂಚಭುಜ",
        className: "shape-pentagon",
        description: "ಪಂಚಭುಜಕ್ಕೆ ಐದು ಬದಿಗಳಿವೆ."
    },
    {
        name: "ಷಡ್ಭುಜ",
        className: "shape-hexagon",
        description: "ಷಡ್ಭುಜಕ್ಕೆ ಆರು ಬದಿಗಳಿವೆ."
    },
    {
        name: "ಅಷ್ಟಭುಜ",
        className: "shape-octagon",
        description: "ಅಷ್ಟಭುಜಕ್ಕೆ ಎಂಟು ಬದಿಗಳಿವೆ."
    },
    {
        name: "ಸಮಲಂಬ ಚತುರ್ಭುಜ",
        className: "shape-trapezoid",
        description: "ಈ ಆಕಾರಕ್ಕೆ ನಾಲ್ಕು ಬದಿಗಳಿವೆ."
    },
    {
        name: "ಸಮಾಂತರ ಚತುರ್ಭುಜ",
        className: "shape-parallelogram",
        description: "ಈ ಆಕಾರದಲ್ಲಿ ಎದುರು ಬದಿಗಳು ಸಮಾಂತರವಾಗಿವೆ."
    },
    {
        name: "ಸಮಬಾಹು ಚತುರ್ಭುಜ",
        className: "shape-rhombus",
        description: "ಈ ಆಕಾರಕ್ಕೆ ನಾಲ್ಕು ಸಮಾನ ಬದಿಗಳಿವೆ."
    },
    {
        name: "ಅರ್ಧಚಂದ್ರಾಕಾರ",
        className: "shape-crescent",
        description: "ಈ ಆಕಾರವು ಬಾಗಿದ ಚಂದ್ರನಂತೆ ಕಾಣುತ್ತದೆ."
    },
    {
        name: "ಅರ್ಧವೃತ್ತ",
        className: "shape-semicircle",
        description: "ಅರ್ಧವೃತ್ತವು ವೃತ್ತದ ಅರ್ಧ ಭಾಗವಾಗಿದೆ."
    },
    {
        name: "ಅಡ್ಡ ಗುರುತು",
        className: "shape-cross",
        description: "ಎರಡು ಗೆರೆಗಳು ಒಂದನ್ನೊಂದು ದಾಟಿದಾಗ ಈ ಆಕಾರ ಬರುತ್ತದೆ."
    },
    {
        name: "ಬಾಣ",
        className: "shape-arrow",
        description: "ಬಾಣವು ಒಂದು ದಿಕ್ಕನ್ನು ತೋರಿಸುತ್ತದೆ."
    },
    {
        name: "ಶಂಕು",
        className: "shape-cone",
        description: "ಶಂಕುವಿಗೆ ದುಂಡಗಿನ ಅಡಿಭಾಗ ಮತ್ತು ಮೊನಚಾದ ತುದಿ ಇರುತ್ತದೆ."
    },
    {
        name: "ಘನ",
        className: "shape-cube",
        description: "ಘನಕ್ಕೆ ಆರು ಚೌಕಾಕಾರದ ಮುಖಗಳಿವೆ."
    }
];

let currentShape = null;
let shapeVoicePlaying = false;
let currentShapeAudio = null;

const shapeDisplay = document.getElementById("shapeDisplay");
const shapeName = document.getElementById("shapeName");
const shapeDescription = document.getElementById("shapeDescription");
const shapeCount = document.getElementById("shapeCount");
const shapeGrid = document.getElementById("shapeGrid");
const progressFill = document.getElementById("shapeProgressFill");
const progress = document.getElementById("shapeProgress");
const previous = document.getElementById("previousShape");
const next = document.getElementById("nextShape");
const audioStatus = document.getElementById("shapeAudioStatus");

progress.setAttribute("aria-valuemax", kannadaShapes.length);

function setShapeLocked(locked) {
    shapeVoicePlaying = locked;

    document.querySelectorAll(".kn-shape-choice").forEach(button => {
        button.disabled = locked;
    });

    previous.disabled =
        locked || currentShape === null || currentShape <= 0;

    next.disabled =
        locked || currentShape === null ||
        currentShape >= kannadaShapes.length - 1;

    previous.setAttribute("aria-disabled", String(previous.disabled));
    next.setAttribute("aria-disabled", String(next.disabled));
}

function speakShape(index) {
    if (currentShapeAudio) {
        currentShapeAudio.pause();
        currentShapeAudio.currentTime = 0;
    }

    const audio = new Audio(`/static/audio/shapes/${index + 1}.mp3`);
    currentShapeAudio = audio;
    audio.volume = 0.85;

    audio.onended = () => {
        audioStatus.textContent = "";
        setShapeLocked(false);
    };

    audio.onerror = () => {
        audioStatus.textContent = "ಧ್ವನಿಯನ್ನು ಪ್ಲೇ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.";
        setShapeLocked(false);
    };

    setShapeLocked(true);
    audioStatus.textContent = "ಧ್ವನಿಯನ್ನು ಕೇಳಿ...";

    audio.play().catch(() => {
        audioStatus.textContent = "ಧ್ವನಿಯನ್ನು ಪ್ಲೇ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.";
        setShapeLocked(false);
    });
}

function showShape(index) {
    if (shapeVoicePlaying || index < 0 ||
        index >= kannadaShapes.length) {
        return;
    }

    currentShape = index;
    const shape = kannadaShapes[index];

    shapeDisplay.className = shape.className;
    shapeDisplay.setAttribute("aria-label", shape.name);

    shapeName.textContent = shape.name;
    shapeDescription.textContent = shape.description;
    shapeCount.textContent =
        `ಆಕಾರ ${index + 1} / ${kannadaShapes.length}`;

    progressFill.style.width =
        `${((index + 1) / kannadaShapes.length) * 100}%`;

    progress.setAttribute("aria-valuenow", index + 1);

    document.querySelectorAll(".kn-shape-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
        button.classList.toggle("selected", i === index);
    });

    setShapeLocked(true);
    speakShape(index);
}

kannadaShapes.forEach((shape, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "shape-choice kn-shape-choice";
    button.textContent = shape.name;
    button.setAttribute("aria-label", shape.name);
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => showShape(index));
    shapeGrid.appendChild(button);
});

previous.addEventListener("click", () => {
    if (!shapeVoicePlaying && currentShape !== null && currentShape > 0) {
        showShape(currentShape - 1);
    }
});

next.addEventListener("click", () => {
    if (!shapeVoicePlaying && currentShape !== null &&
        currentShape < kannadaShapes.length - 1) {
        showShape(currentShape + 1);
    }
});

// Initial state
shapeDisplay.className = "";
shapeDisplay.setAttribute("aria-label", "ಯಾವುದೇ ಆಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿಲ್ಲ");

shapeName.textContent = "ಆಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ";
shapeDescription.textContent = "ಕಲಿಯಲು ಕೆಳಗಿನ ಯಾವುದೇ ಆಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.";
shapeCount.textContent = "ಯಾವುದೇ ಆಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿಲ್ಲ";

progressFill.style.width = "0%";
progress.setAttribute("aria-valuenow", 0);

previous.disabled = true;
next.disabled = true;
