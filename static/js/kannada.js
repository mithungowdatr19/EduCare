const kannadaData = {
    vowels: [
        ["ಅ", "a"], ["ಆ", "aa"], ["ಇ", "i"], ["ಈ", "ee"],
        ["ಉ", "u"], ["ಊ", "oo"], ["ಋ", "ru"], ["ಎ", "e"],
        ["ಏ", "ae"], ["ಐ", "ai"], ["ಒ", "o"], ["ಓ", "oo"],
        ["ಔ", "au"], ["ಅಂ", "am"], ["ಅಃ", "aha"]
    ],

    consonants: [
        ["ಕ", "ka"], ["ಖ", "kha"], ["ಗ", "ga"], ["ಘ", "gha"], ["ಙ", "nga"],
        ["ಚ", "cha"], ["ಛ", "chha"], ["ಜ", "ja"], ["ಝ", "jha"], ["ಞ", "nya"],
        ["ಟ", "ṭa"], ["ಠ", "ṭha"], ["ಡ", "ḍa"], ["ಢ", "ḍha"], ["ಣ", "ṇa"],
        ["ತ", "ta"], ["ಥ", "tha"], ["ದ", "da"], ["ಧ", "dha"], ["ನ", "na"],
        ["ಪ", "pa"], ["ಫ", "pha"], ["ಬ", "ba"], ["ಭ", "bha"], ["ಮ", "ma"],
        ["ಯ", "ya"], ["ರ", "ra"], ["ಲ", "la"], ["ವ", "va"],
        ["ಶ", "sha"], ["ಷ", "ṣha"], ["ಸ", "sa"], ["ಹ", "ha"], ["ಳ", "ḷa"]
    ],

    combined: [
        ["ಕ್ಷ", "ksha"], ["ಜ್ಞ", "jnya"]
    ]
};


const kannadaAudioFiles = {
    "ಅ":"a", "ಆ":"aa", "ಇ":"i", "ಈ":"ii",
    "ಉ":"u", "ಊ":"uu", "ಋ":"ru", "ಎ":"e",
    "ಏ":"ee", "ಐ":"ai", "ಒ":"o", "ಓ":"oo",
    "ಔ":"au", "ಅಂ":"am", "ಅಃ":"aha",
    "ಕ":"ka", "ಖ":"kha", "ಗ":"ga", "ಘ":"gha", "ಙ":"nga",
    "ಚ":"cha", "ಛ":"chha", "ಜ":"ja", "ಝ":"jha", "ಞ":"nya",
    "ಟ":"tta", "ಠ":"ttha", "ಡ":"dda", "ಢ":"ddha", "ಣ":"nna",
    "ತ":"ta", "ಥ":"tha", "ದ":"da", "ಧ":"dha", "ನ":"na",
    "ಪ":"pa", "ಫ":"pha", "ಬ":"ba", "ಭ":"bha", "ಮ":"ma",
    "ಯ":"ya", "ರ":"ra", "ಲ":"la", "ವ":"va",
    "ಶ":"sha", "ಷ":"ssha", "ಸ":"sa", "ಹ":"ha", "ಳ":"lla",
    "ಕ್ಷ":"ksha", "ಜ್ಞ":"jnya"
};

let currentKannadaAudio = null;
let kannadaSpeechTimer = null;

const kannadaAudioCache = {};

function preloadKannadaAudio() {
    Object.values(kannadaAudioFiles).forEach(filename => {
        const audio = new Audio(`/static/audio/kannada/${filename}.wav`);
        audio.preload = "auto";
        audio.load();
        kannadaAudioCache[filename] = audio;
    });
}


const categoryNames = {
    vowels: "ಸ್ವರಗಳು — ಕನ್ನಡದ ಸ್ವತಂತ್ರ ಸ್ವರ ಅಕ್ಷರಗಳು",
    consonants: "ವ್ಯಂಜನಗಳು — ಕನ್ನಡದ ವ್ಯಂಜನ ಅಕ್ಷರಗಳು",
    combined: "ಸಂಯುಕ್ತಾಕ್ಷರಗಳು — ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಅಕ್ಷರಗಳ ಸಂಯೋಜನೆ"
};

// Global indexes for the 51 Kannada Varnamala items.
const kannadaCategoryOffsets = {
    vowels: 0,
    consonants: 15,
    combined: 49
};

let currentCategory = "vowels";
let currentIndex = null;
let currentData = kannadaData[currentCategory];
const letterDisplay = document.getElementById("letterDisplay");
const exampleEmoji = document.getElementById("exampleEmoji");
const exampleWord = document.getElementById("exampleWord");
const letterCount = document.getElementById("letterCount");
const progressFill = document.getElementById("progressFill");
const progressTrack = document.getElementById("progressTrack");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const kannadaList = document.getElementById("kannadaList");
const categoryDescription = document.getElementById("categoryDescription");

async function recordKannadaProgress(index) {
    const globalIndex = kannadaCategoryOffsets[currentCategory] + index;

    try {
        const response = await fetch("/api/lesson-progress/item", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({
                language: "kannada",
                category: "varnamala",
                item_key: String(globalIndex)
            })
        });

        if (!response.ok) {
            console.error(
                "Could not save Kannada progress:",
                response.status
            );
        }
    } catch (error) {
        console.error("Kannada progress network error:", error);
    }
}


function updateKannadaNavigation() {
    previousButton.disabled =
        currentIndex === null || currentIndex === 0;

    nextButton.disabled =
        currentIndex === null ||
        currentIndex === currentData.length - 1;
}

function renderKannadaLetters() {
    kannadaList.replaceChildren();

    currentData.forEach(([letter], index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "letter-choice kannada-letter-choice";

        const mainLetter = document.createElement("span");
        mainLetter.textContent = letter;

        button.appendChild(mainLetter);
        button.setAttribute("aria-label", letter);
        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            displayKannadaLetter(index, true);
        });

        kannadaList.appendChild(button);
    });
}

function displayKannadaLetter(index, shouldSpeak = false) {
    if (index < 0 || index >= currentData.length) {
        return;
    }

    currentIndex = index;

    // Record the selected letter in Firestore.
    recordKannadaProgress(index);

    updateKannadaNavigation();
    const [letter] = currentData[index];

    letterDisplay.textContent = letter;
    exampleEmoji.textContent = letter;
    exampleWord.textContent = letter;
    letterCount.textContent =
        `ಅಕ್ಷರ ${index + 1} / ${currentData.length}`;

    const progress = ((index + 1) / currentData.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressTrack.setAttribute("aria-valuemax", currentData.length);
    progressTrack.setAttribute("aria-valuenow", index + 1);

    document.querySelectorAll(".kannada-letter-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
    });

    if (shouldSpeak) {
        speakKannadaLetter(letter);
    }
}

function speakKannadaLetter(letter) {
    const audioFile = kannadaAudioFiles[letter];
    const audio = kannadaAudioCache[audioFile];

    if (!audio) {
        console.error("Kannada audio unavailable:", letter);
        return;
    }

    if (currentKannadaAudio) {
        currentKannadaAudio.pause();
        currentKannadaAudio.currentTime = 0;
        currentKannadaAudio.onended = null;
        currentKannadaAudio.onerror = null;
    }

    currentKannadaAudio = audio;
    audio.currentTime = 0;
    audio.volume = 1.0;
    audio.playbackRate = 0.60;
    audio.preservesPitch = true;

    audio.onended = () => {
        if (currentKannadaAudio === audio) {
            currentKannadaAudio = null;
        }
    };

    audio.onerror = () => {
        if (currentKannadaAudio === audio) {
            console.error("Kannada audio error:", audioFile);
            currentKannadaAudio = null;
        }
    };

    audio.play().catch(error => {
        if (currentKannadaAudio === audio) {
            console.error("Kannada playback failed:", error);
            currentKannadaAudio = null;
        }
    });
}

function changeKannadaCategory(category) {
    if (!kannadaData[category]) return;


    currentCategory = category;
    currentData = kannadaData[category];
    currentIndex = null;
    updateKannadaNavigation();

    document.querySelectorAll(".kannada-tab").forEach(button => {
        const active = button.dataset.category === category;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    categoryDescription.textContent = categoryNames[category];

    letterDisplay.textContent = "ಅ";
    exampleEmoji.textContent = "ಅ";
    exampleWord.textContent = "ಅಕ್ಷರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.";
    letterCount.textContent = "ಅಕ್ಷರವನ್ನು ಆಯ್ಕೆಮಾಡಿ";
    progressFill.style.width = "0%";
    progressTrack.setAttribute("aria-valuemax", currentData.length);
    progressTrack.setAttribute("aria-valuenow", 0);

    renderKannadaLetters();
updateKannadaNavigation();
}

document.querySelectorAll(".kannada-tab").forEach(button => {
    button.addEventListener("click", () => {
        changeKannadaCategory(button.dataset.category);
    });
});

previousButton.addEventListener("click", () => {
    if (currentIndex !== null && currentIndex > 0) {
        displayKannadaLetter(currentIndex - 1, true);
    }
});

nextButton.addEventListener("click", () => {
    if (currentIndex !== null && currentIndex < currentData.length - 1) {
        displayKannadaLetter(currentIndex + 1, true);
    }
});

preloadKannadaAudio();

renderKannadaLetters();
