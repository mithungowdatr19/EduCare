// ==========================================
// EDUCARE - HINDI VARNAMALA
// Voice: Microsoft Swara Neural
// Categories: Swar, Vyanjan, Sanyuktakshar
// ==========================================

const hindiData = {
    vowels: [
        ["अ", "अनार", "🍎"],
        ["आ", "आम", "🥭"],
        ["इ", "इमली", "🌿"],
        ["ई", "ईख", "🎋"],
        ["उ", "उल्लू", "🦉"],
        ["ऊ", "ऊन", "🧶"],
        ["ऋ", "ऋषि", "🧘"],
        ["ए", "एड़ी", "🦶"],
        ["ऐ", "ऐनक", "👓"],
        ["ओ", "ओखली", "🥣"],
        ["औ", "औजार", "🔧"],
        ["अं", "अंगूर", "🍇"],
        ["अः", "दुःख", "😟"]
    ],

    consonants: [
        ["क", "कमल", "🪷"], ["ख", "खरगोश", "🐇"],
        ["ग", "गमला", "🪴"], ["घ", "घर", "🏠"],
        ["ङ", "अंग", "🧍"],
        ["च", "चम्मच", "🥄"], ["छ", "छाता", "☂️"],
        ["ज", "जहाज", "🚢"], ["झ", "झंडा", "🚩"],
        ["ञ", "पञ्च", "📖"],
        ["ट", "टमाटर", "🍅"], ["ठ", "ठेला", "🛒"],
        ["ड", "डमरू", "🥁"], ["ढ", "ढक्कन", "🫙"],
        ["ण", "गणेश", "🐘"],
        ["त", "तरबूज", "🍉"], ["थ", "थाली", "🍽️"],
        ["द", "दरवाजा", "🚪"], ["ध", "धनुष", "🏹"],
        ["न", "नल", "🚰"],
        ["प", "पतंग", "🪁"], ["फ", "फल", "🍎"],
        ["ब", "बतख", "🦆"], ["भ", "भालू", "🐻"],
        ["म", "मछली", "🐟"],
        ["य", "योग", "🧘"], ["र", "रथ", "🛺"],
        ["ल", "लड्डू", "🍬"], ["व", "वन", "🌳"],
        ["श", "शेर", "🦁"], ["ष", "षट्कोण", "⬡"],
        ["स", "सूरज", "☀️"], ["ह", "हाथी", "🐘"],
        ["ड़", "पेड़", "🌳"], ["ढ़", "पढ़ना", "📚"]
    ],

    combined: [
        ["क्ष", "क्षमा", "🙏"],
        ["त्र", "त्रिशूल", "🔱"],
        ["ज्ञ", "ज्ञान", "📖"],
        ["श्र", "श्रम", "💪"]
    ]
};

const categoryNames = {
    vowels: "स्वर — हिंदी के स्वतंत्र स्वर अक्षर",
    consonants: "व्यंजन — हिंदी के व्यंजन अक्षर",
    combined: "संयुक्ताक्षर — दो या अधिक अक्षरों के मेल से बने अक्षर"
};

const AUDIO_BASE = "/static/audio/hindi/varnamala/";

let currentCategory = "vowels";
let currentData = hindiData[currentCategory];
let currentIndex = null;
let hindiVoicePlaying = false;

const letterDisplay = document.getElementById("letterDisplay");
const exampleEmoji = document.getElementById("exampleEmoji");
const exampleWord = document.getElementById("exampleWord");
const letterCount = document.getElementById("letterCount");
const progressFill = document.getElementById("progressFill");
const progressTrack = document.getElementById("progressTrack");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const alphabetList = document.getElementById("alphabetList");
const categoryDescription = document.getElementById("categoryDescription");

const hindiAudioPlayer = new Audio();
hindiAudioPlayer.preload = "auto";

function getAudioFile(index) {
    const number = String(index + 1).padStart(2, "0");

    if (currentCategory === "vowels") {
        return `${AUDIO_BASE}combined/pair-${number}.mp3`;
    }

    if (currentCategory === "consonants") {
        return `${AUDIO_BASE}consonants/pair-${number}.mp3`;
    }

    return `${AUDIO_BASE}conjuncts/pair-${number}.mp3`;
}

function updateNavigation() {
    previousButton.disabled =
        hindiVoicePlaying || currentIndex === null || currentIndex === 0;

    nextButton.disabled =
        hindiVoicePlaying ||
        currentIndex === null ||
        currentIndex === currentData.length - 1;
}

function setHindiAlphabetLocked(locked) {
    hindiVoicePlaying = locked;

    document.querySelectorAll(".hindi-letter-choice").forEach(button => {
        button.disabled = locked;
    });

    updateNavigation();
}

function playHindiAudio(index) {
    const audioFile = getAudioFile(index);

    hindiAudioPlayer.pause();
    hindiAudioPlayer.onended = null;
    hindiAudioPlayer.onerror = null;
    hindiAudioPlayer.currentTime = 0;
    hindiAudioPlayer.src = audioFile;
    hindiAudioPlayer.load();

    setHindiAlphabetLocked(true);

    hindiAudioPlayer.onended = () => {
        setHindiAlphabetLocked(false);
    };

    hindiAudioPlayer.onerror = () => {
        console.error("Hindi audio unavailable:", audioFile);
        setHindiAlphabetLocked(false);
    };

    hindiAudioPlayer.play().catch(error => {
        console.error("Hindi audio playback failed:", error);
        setHindiAlphabetLocked(false);
    });
}

function displayHindiLetter(index, shouldSpeak = false) {
    if (
        hindiVoicePlaying ||
        index < 0 ||
        index >= currentData.length
    ) {
        return;
    }

    currentIndex = index;

    const [letter, word, emoji] = currentData[index];

    letterDisplay.textContent = letter;
    exampleEmoji.textContent = emoji;
    exampleWord.textContent = `${letter} – ${word}`;

    letterCount.textContent =
        `अक्षर ${index + 1} / ${currentData.length}`;

    const progress = ((index + 1) / currentData.length) * 100;

    progressFill.style.width = `${progress}%`;
    progressTrack.setAttribute("aria-valuemax", currentData.length);
    progressTrack.setAttribute("aria-valuenow", index + 1);

    document.querySelectorAll(".hindi-letter-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
    });

    if (shouldSpeak) {
        playHindiAudio(index);
    } else {
        updateNavigation();
    }
}

function renderHindiLetters() {
    alphabetList.replaceChildren();

    currentData.forEach(([letter, word, emoji], index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "letter-choice hindi-letter-choice";

        const mainLetter = document.createElement("span");
        mainLetter.textContent = letter;

        const icon = document.createElement("small");
        icon.textContent = emoji;

        button.append(mainLetter, icon);

        button.setAttribute("aria-label", `${letter} - ${word}`);
        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            displayHindiLetter(index, true);
        });

        alphabetList.appendChild(button);
    });
}

function changeHindiCategory(category) {
    if (!hindiData[category] || hindiVoicePlaying) return;

    hindiAudioPlayer.pause();
    hindiAudioPlayer.onended = null;
    hindiAudioPlayer.onerror = null;

    currentCategory = category;
    currentData = hindiData[category];
    currentIndex = null;

    document.querySelectorAll(".hindi-tab").forEach(button => {
        const active = button.dataset.category === category;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    categoryDescription.textContent = categoryNames[category];

    letterDisplay.textContent = "?";
    exampleEmoji.textContent = "🔤";
    exampleWord.textContent = "सीखना शुरू करने के लिए नीचे एक अक्षर चुनें।";
    letterCount.textContent = "एक अक्षर चुनें";

    progressFill.style.width = "0%";
    progressTrack.setAttribute("aria-valuemax", currentData.length);
    progressTrack.setAttribute("aria-valuenow", 0);

    renderHindiLetters();
    updateNavigation();
}

document.querySelectorAll(".hindi-tab").forEach(button => {
    button.addEventListener("click", () => {
        changeHindiCategory(button.dataset.category);
    });
});

previousButton.addEventListener("click", () => {
    if (currentIndex !== null && currentIndex > 0) {
        displayHindiLetter(currentIndex - 1, true);
    }
});

nextButton.addEventListener("click", () => {
    if (currentIndex !== null && currentIndex < currentData.length - 1) {
        displayHindiLetter(currentIndex + 1, true);
    }
});

renderHindiLetters();
updateNavigation();
