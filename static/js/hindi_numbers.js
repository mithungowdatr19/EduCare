const hindiDigits = ["०","१","२","३","४","५","६","७","८","९"];

const hindiWords = [
    "",
    "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस",
    "ग्यारह", "बारह", "तेरह", "चौदह", "पंद्रह", "सोलह", "सत्रह", "अठारह", "उन्नीस", "बीस",
    "इक्कीस", "बाईस", "तेईस", "चौबीस", "पच्चीस", "छब्बीस", "सत्ताईस", "अट्ठाईस", "उनतीस", "तीस",
    "इकतीस", "बत्तीस", "तैंतीस", "चौंतीस", "पैंतीस", "छत्तीस", "सैंतीस", "अड़तीस", "उनतालीस", "चालीस",
    "इकतालीस", "बयालीस", "तैंतालीस", "चवालीस", "पैंतालीस", "छियालीस", "सैंतालीस", "अड़तालीस", "उनचास", "पचास",
    "इक्यावन", "बावन", "तिरपन", "चौवन", "पचपन", "छप्पन", "सत्तावन", "अट्ठावन", "उनसठ", "साठ",
    "इकसठ", "बासठ", "तिरसठ", "चौंसठ", "पैंसठ", "छियासठ", "सड़सठ", "अड़सठ", "उनहत्तर", "सत्तर",
    "इकहत्तर", "बहत्तर", "तिहत्तर", "चौहत्तर", "पचहत्तर", "छिहत्तर", "सतहत्तर", "अठहत्तर", "उन्नासी", "अस्सी",
    "इक्यासी", "बयासी", "तिरासी", "चौरासी", "पचासी", "छियासी", "सतासी", "अट्ठासी", "नवासी", "नब्बे",
    "इक्यानवे", "बानवे", "तिरानवे", "चौरानवे", "पंचानवे", "छियानवे", "सत्तानवे", "अट्ठानवे", "निन्यानवे", "एक सौ"
];

let currentNumber = 1;
let currentAudio = null;
let numberVoicePlaying = false;

const numberDisplay = document.getElementById("numberDisplay");
const numberWord = document.getElementById("numberWord");
const numberCount = document.getElementById("numberCount");
const numberGrid = document.getElementById("numberGrid");
const numberProgress = document.getElementById("numberProgress");
const numberProgressFill = document.getElementById("numberProgressFill");
const progressLabel = document.getElementById("progressLabel");
const previousButton = document.getElementById("previousNumber");
const nextButton = document.getElementById("nextNumber");

function toHindiDigits(number) {
    return String(number).replace(/[0-9]/g, digit =>
        hindiDigits[Number(digit)]
    );
}

function setNumberLocked(locked) {
    numberVoicePlaying = locked;

    document.querySelectorAll(".hi-number-choice").forEach(button => {
        button.disabled = locked;
    });

    previousButton.disabled = locked || currentNumber === 1;
    nextButton.disabled = locked || currentNumber === 100;
}

function displayNumber(number, shouldSpeak = false) {
    if (numberVoicePlaying || number < 1 || number > 100) return;

    currentNumber = number;

    numberDisplay.textContent = toHindiDigits(number);
    numberDisplay.classList.toggle(
        "is-three-digit",
        String(number).length === 3
    );
    numberWord.textContent = hindiWords[number];
    numberCount.textContent =
        `संख्या ${toHindiDigits(number)} / १००`;

    numberProgressFill.style.width = `${number}%`;
    numberProgress.setAttribute("aria-valuenow", number);

    progressLabel.textContent =
        `प्रगति: ${toHindiDigits(number)} / १००`;

    document.querySelectorAll(".hi-number-choice").forEach(button => {
        button.setAttribute(
            "aria-pressed",
            String(Number(button.dataset.number) === number)
        );
    });

    setNumberLocked(false);

    if (shouldSpeak) {
        speakNumber(number);
    }
}

function speakNumber(number) {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    setNumberLocked(true);

    const audio = new Audio(
        `/static/audio/hindi/numbers/${number}.mp3`
    );

    currentAudio = audio;
    audio.volume = 0.9;

    audio.onended = () => {
        setNumberLocked(false);
    };

    audio.onerror = () => {
        speakUsingBrowser(number);
    };

    audio.play().catch(() => {
        speakUsingBrowser(number);
    });
}

function speakUsingBrowser(number) {
    if (!("speechSynthesis" in window)) {
        setNumberLocked(false);
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(hindiWords[number]);
    speech.lang = "hi-IN";
    speech.rate = 0.75;
    speech.pitch = 1;

    speech.onend = () => setNumberLocked(false);
    speech.onerror = () => setNumberLocked(false);

    window.speechSynthesis.speak(speech);
}

function createNumberGrid() {
    for (let number = 1; number <= 100; number++) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "hi-number-choice";
        button.textContent = toHindiDigits(number);
        button.dataset.number = number;
        button.setAttribute("aria-label", hindiWords[number]);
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
