const kannadaDigits = ["೦","೧","೨","೩","೪","೫","೬","೭","೮","೯"];

const kannadaWords = [
    "",
    "ಒಂದು",
    "ಎರಡು",
    "ಮೂರು",
    "ನಾಲ್ಕು",
    "ಐದು",
    "ಆರು",
    "ಏಳು",
    "ಎಂಟು",
    "ಒಂಬತ್ತು",
    "ಹತ್ತು",
    "ಹನ್ನೊಂದು",
    "ಹನ್ನೆರಡು",
    "ಹದಿಮೂರು",
    "ಹದಿನಾಲ್ಕು",
    "ಹದಿನೈದು",
    "ಹದಿನಾರು",
    "ಹದಿನೇಳು",
    "ಹದಿನೆಂಟು",
    "ಹತ್ತೊಂಬತ್ತು",
    "ಇಪ್ಪತ್ತು",
    "ಇಪ್ಪತ್ತೊಂದು",
    "ಇಪ್ಪತ್ತೆರಡು",
    "ಇಪ್ಪತ್ತಮೂರು",
    "ಇಪ್ಪತ್ನಾಲ್ಕು",
    "ಇಪ್ಪತ್ತೈದು",
    "ಇಪ್ಪತ್ತಾರು",
    "ಇಪ್ಪತ್ತೇಳು",
    "ಇಪ್ಪತ್ತೆಂಟು",
    "ಇಪ್ಪತ್ತೊಂಬತ್ತು",
    "ಮೂವತ್ತು",
    "ಮೂವತ್ತೊಂದು",
    "ಮೂವತ್ತೆರಡು",
    "ಮೂವತ್ತಮೂರು",
    "ಮೂವತ್ತನಾಲ್ಕು",
    "ಮೂವತ್ತೈದು",
    "ಮೂವತ್ತಾರು",
    "ಮೂವತ್ತೇಳು",
    "ಮೂವತ್ತೆಂಟು",
    "ಮೂವತ್ತೊಂಬತ್ತು",
    "ನಲವತ್ತು",
    "ನಲವತ್ತೊಂದು",
    "ನಲವತ್ತೆರಡು",
    "ನಲವತ್ತಮೂರು",
    "ನಲವತ್ತನಾಲ್ಕು",
    "ನಲವತ್ತೈದು",
    "ನಲವತ್ತಾರು",
    "ನಲವತ್ತೇಳು",
    "ನಲವತ್ತೆಂಟು",
    "ನಲವತ್ತೊಂಬತ್ತು",
    "ಐವತ್ತು",
    "ಐವತ್ತೊಂದು",
    "ಐವತ್ತೆರಡು",
    "ಐವತ್ತಮೂರು",
    "ಐವತ್ತನಾಲ್ಕು",
    "ಐವತ್ತೈದು",
    "ಐವತ್ತಾರು",
    "ಐವತ್ತೇಳು",
    "ಐವತ್ತೆಂಟು",
    "ಐವತ್ತೊಂಬತ್ತು",
    "ಅರವತ್ತು",
    "ಅರವತ್ತೊಂದು",
    "ಅರವತ್ತೆರಡು",
    "ಅರವತ್ತಮೂರು",
    "ಅರವತ್ತನಾಲ್ಕು",
    "ಅರವತ್ತೈದು",
    "ಅರವತ್ತಾರು",
    "ಅರವತ್ತೇಳು",
    "ಅರವತ್ತೆಂಟು",
    "ಅರವತ್ತೊಂಬತ್ತು",
    "ಎಪ್ಪತ್ತು",
    "ಎಪ್ಪತ್ತೊಂದು",
    "ಎಪ್ಪತ್ತೆರಡು",
    "ಎಪ್ಪತ್ತಮೂರು",
    "ಎಪ್ಪತ್ತನಾಲ್ಕು",
    "ಎಪ್ಪತ್ತೈದು",
    "ಎಪ್ಪತ್ತಾರು",
    "ಎಪ್ಪತ್ತೇಳು",
    "ಎಪ್ಪತ್ತೆಂಟು",
    "ಎಪ್ಪತ್ತೊಂಬತ್ತು",
    "ಎಂಬತ್ತು",
    "ಎಂಬತ್ತೊಂದು",
    "ಎಂಬತ್ತೆರಡು",
    "ಎಂಬತ್ತಮೂರು",
    "ಎಂಬತ್ತನಾಲ್ಕು",
    "ಎಂಬತ್ತೈದು",
    "ಎಂಬತ್ತಾರು",
    "ಎಂಬತ್ತೇಳು",
    "ಎಂಬತ್ತೆಂಟು",
    "ಎಂಬತ್ತೊಂಬತ್ತು",
    "ತೊಂಬತ್ತು",
    "ತೊಂಬತ್ತೊಂದು",
    "ತೊಂಬತ್ತೆರಡು",
    "ತೊಂಬತ್ತಮೂರು",
    "ತೊಂಬತ್ತನಾಲ್ಕು",
    "ತೊಂಬತ್ತೈದು",
    "ತೊಂಬತ್ತಾರು",
    "ತೊಂಬತ್ತೇಳು",
    "ತೊಂಬತ್ತೆಂಟು",
    "ತೊಂಬತ್ತೊಂಬತ್ತು",
    "ನೂರು"
];

let currentNumber = 1;
let numberVoicePlaying = false;
let currentNumberAudio = null;

const numberDisplay = document.getElementById("numberDisplay");
const numberWord = document.getElementById("numberWord");
const numberCount = document.getElementById("numberCount");
const numberGrid = document.getElementById("numberGrid");
const numberProgress = document.getElementById("numberProgress");
const numberProgressFill = document.getElementById("numberProgressFill");
const progressLabel = document.getElementById("progressLabel");
const previousButton = document.getElementById("previousNumber");
const nextButton = document.getElementById("nextNumber");

function toKannadaDigits(number) {
    return String(number).replace(/[0-9]/g, digit => kannadaDigits[Number(digit)]);
}

function setNumberLocked(locked) {
    numberVoicePlaying = locked;

    document.querySelectorAll(".kn-number-choice").forEach(button => {
        button.disabled = locked;
    });

    previousButton.disabled = locked || currentNumber === 1;
    nextButton.disabled = locked || currentNumber === 100;
}


function displayNumber(number, shouldSpeak = false) {
    if (numberVoicePlaying || number < 1 || number > 100) return;

    currentNumber = number;

    numberDisplay.textContent = toKannadaDigits(number);

    numberDisplay.classList.remove(
        "number-length-1", "number-length-2", "number-length-3"
    );
    const digitLength = String(number).length;
    numberDisplay.classList.add(`number-length-${digitLength}`);
    numberWord.textContent = kannadaWords[number];
    numberCount.textContent =
        `ಸಂಖ್ಯೆ ${toKannadaDigits(number)} / ೧೦೦`;

    numberProgressFill.style.width = `${number}%`;
    numberProgress.setAttribute("aria-valuenow", number);

    progressLabel.textContent =
        `ಪ್ರಗತಿ: ${toKannadaDigits(number)} / ೧೦೦`;

    document.querySelectorAll(".kn-number-choice").forEach(button => {
        const selected = Number(button.dataset.number) === number;
        button.setAttribute("aria-pressed", String(selected));
    });

    setNumberLocked(false);

    if (shouldSpeak) {
        speakNumber(number);
    }
}


function speakNumber(number) {
    if (currentNumberAudio) {
        currentNumberAudio.pause();
        currentNumberAudio.currentTime = 0;
    }

    const audio = new Audio(`/static/audio/numbers/${number}.mp3`);
    currentNumberAudio = audio;
    audio.volume = 0.85;

    audio.onended = () => setNumberLocked(false);
    audio.onerror = () => {
        setNumberLocked(false);
        numberCount.textContent = "ಧ್ವನಿ ಪ್ಲೇ ಆಗಲಿಲ್ಲ";
    };

    setNumberLocked(true);

    audio.play().catch(() => {
        setNumberLocked(false);
        numberCount.textContent = "ಧ್ವನಿ ಪ್ಲೇ ಆಗಲಿಲ್ಲ";
    });
}

function createNumberGrid() {
    for (let number = 1; number <= 100; number++) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "kn-number-choice";
        button.textContent = toKannadaDigits(number);
        button.dataset.number = number;
        button.setAttribute("aria-label", kannadaWords[number]);
        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            displayNumber(number, true);
        });

        numberGrid.appendChild(button);
    }
}


previousButton.addEventListener("click", () => {
    if (currentNumber > 1) {
        displayNumber(currentNumber - 1, true);
    }
});

nextButton.addEventListener("click", () => {
    if (currentNumber < 100) {
        displayNumber(currentNumber + 1, true);
    }
});


createNumberGrid();
displayNumber(1);

