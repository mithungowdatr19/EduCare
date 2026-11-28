const ones = [
    "Zero", "One", "Two", "Three", "Four", "Five",
    "Six", "Seven", "Eight", "Nine", "Ten", "Eleven",
    "Twelve", "Thirteen", "Fourteen", "Fifteen",
    "Sixteen", "Seventeen", "Eighteen", "Nineteen"
];

const tens = [
    "", "", "Twenty", "Thirty", "Forty",
    "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
];

function numberToWords(number) {
    if (number < 20) return ones[number];

    if (number < 100) {
        const ten = Math.floor(number / 10);
        const remainder = number % 10;
        return tens[ten] + (remainder ? " " + ones[remainder] : "");
    }

    return "One Hundred";
}

let currentNumber = null;

const numberDisplay = document.getElementById("numberDisplay");
const numberWord = document.getElementById("numberWord");
const numberObjects = document.getElementById("numberObjects");
const numberCount = document.getElementById("numberCount");
const numberProgressFill = document.getElementById("numberProgressFill");
const numberProgress = document.getElementById("numberProgress");
const numberGrid = document.getElementById("numberGrid");
const previousNumber = document.getElementById("previousNumber");
const nextNumber = document.getElementById("nextNumber");


let numberVoicePlaying = false;

async function recordNumberProgress(number) {
    try {
        const response = await fetch("/api/lesson-progress/item", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({
                language: "english",
                category: "numbers",
                item_key: String(number - 1)
            })
        });

        if (!response.ok) {
            console.error("Could not save number progress:", response.status);
        }
    } catch (error) {
        console.error("Number progress network error:", error);
    }
}

function setNumberLocked(locked) {
    numberVoicePlaying = locked;

    document.querySelectorAll(".number-choice").forEach(button => {
        button.disabled = locked;
    });

    previousNumber.disabled = locked || currentNumber === null || currentNumber === 1;
    nextNumber.disabled = locked || currentNumber === null || currentNumber === 100;
}

function displayNumber(number, shouldSpeak = false) {
    if (numberVoicePlaying || number < 1 || number > 100) return;

    currentNumber = number;
    recordNumberProgress(number);
    const word = numberToWords(number);

    numberDisplay.textContent = number;
    numberWord.textContent = word;
    numberCount.textContent = `Number ${number} of 100`;

    numberProgressFill.style.width = `${number}%`;
    numberProgress.setAttribute("aria-valuenow", number);

    document.querySelectorAll(".number-choice").forEach(button => {
        const selected = Number(button.textContent) === number;
        button.setAttribute("aria-pressed", String(selected));
    });

    if (shouldSpeak) {
        setNumberLocked(true);
        speakNumber(number);
    } else {
        setNumberLocked(false);
    }
}

function speakNumber(number) {
    if (!("speechSynthesis" in window)) {
        setNumberLocked(false);
        return;
    }

    const word = numberToWords(number).toUpperCase();
    const spelling = word.replace(/[^A-Z]/g, "").split("").join(", ");

    const spellingSpeech = new SpeechSynthesisUtterance(spelling);
    spellingSpeech.lang = "en-IN";
    spellingSpeech.rate = 1.0;
    spellingSpeech.pitch = 1;

    const wordSpeech = new SpeechSynthesisUtterance(word);
    wordSpeech.lang = "en-IN";
    wordSpeech.rate = 0.78;
    wordSpeech.pitch = 1;

    spellingSpeech.onend = () => {
        setTimeout(() => window.speechSynthesis.speak(wordSpeech), 100);
    };

    spellingSpeech.onerror = () => setNumberLocked(false);
    wordSpeech.onend = () => setNumberLocked(false);
    wordSpeech.onerror = () => setNumberLocked(false);

    window.speechSynthesis.speak(spellingSpeech);
}

function numberBorderColor(number) {
    const stops = [
        { n: 1, color: [59, 130, 246] },
        { n: 25, color: [34, 197, 94] },
        { n: 50, color: [234, 179, 8] },
        { n: 75, color: [249, 115, 22] },
        { n: 100, color: [239, 68, 68] }
    ];

    let start = stops[0];
    let end = stops[stops.length - 1];

    for (let i = 0; i < stops.length - 1; i++) {
        if (number >= stops[i].n && number <= stops[i + 1].n) {
            start = stops[i];
            end = stops[i + 1];
            break;
        }
    }

    const t = (number - start.n) / (end.n - start.n);
    const rgb = start.color.map((value, i) =>
        Math.round(value + (end.color[i] - value) * t)
    );

    return `rgb(${rgb.join(", ")})`;
}

for (let number = 1; number <= 100; number++) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "number-choice";
    button.textContent = number;
    button.setAttribute("aria-label", `Learn number ${number}`);
    button.setAttribute("aria-pressed", "false");
    button.style.setProperty("border-color", numberBorderColor(number), "important");
    button.style.setProperty("border-width", "2px", "important");

    button.addEventListener("click", () => displayNumber(number, true));

    numberGrid.appendChild(button);
}

previousNumber.addEventListener("click", () => {
    if (currentNumber !== null && currentNumber > 1) displayNumber(currentNumber - 1, true);
});

nextNumber.addEventListener("click", () => {
    if (currentNumber !== null && currentNumber < 100) displayNumber(currentNumber + 1, true);
});



setNumberLocked(false);
