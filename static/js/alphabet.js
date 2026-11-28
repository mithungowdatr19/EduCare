const alphabetData = [
    ["A", "Apple", "🍎"], ["B", "Ball", "⚽"],
    ["C", "Cat", "🐱"], ["D", "Dog", "🐶"],
    ["E", "Elephant", "🐘"], ["F", "Fish", "🐟"],
    ["G", "Grapes", "🍇"], ["H", "House", "🏠"],
    ["I", "Ice Cream", "🍦"], ["J", "Juice", "🧃"],
    ["K", "Kite", "🪁"], ["L", "Lion", "🦁"],
    ["M", "Mango", "🥭"], ["N", "Nest", "🪺"],
    ["O", "Orange", "🍊"], ["P", "Parrot", "🦜"],
    ["Q", "Queen", "👑"], ["R", "Rabbit", "🐰"],
    ["S", "Sun", "☀️"], ["T", "Tiger", "🐯"],
    ["U", "Umbrella", "☂️"], ["V", "Van", "🚐"],
    ["W", "Watch", "⌚"], ["X", "Xylophone", "🎵"],
    ["Y", "Yak", "🐂"], ["Z", "Zebra", "🦓"]
];

let currentIndex = null;

const letterDisplay = document.getElementById("letterDisplay");
const exampleEmoji = document.getElementById("exampleEmoji");
const exampleWord = document.getElementById("exampleWord");
const letterCount = document.getElementById("letterCount");
const progressFill = document.getElementById("progressFill");
const progressTrack = document.getElementById("progressTrack");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const alphabetList = document.getElementById("alphabetList");


let alphabetVoicePlaying = false;

async function recordAlphabetProgress(index) {
    try {
        const response = await fetch("/api/lesson-progress/item", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({
                language: "english",
                category: "alphabets",
                item_key: String(index)
            })
        });

        if (!response.ok) {
            console.error("Could not save alphabet progress:", response.status);
        }
    } catch (error) {
        console.error("Alphabet progress network error:", error);
    }
}

function setAlphabetLocked(locked) {
    alphabetVoicePlaying = locked;

    document.querySelectorAll(".letter-choice").forEach(button => {
        button.disabled = locked;
    });

    previousButton.disabled = locked || currentIndex === null || currentIndex === 0;
    nextButton.disabled = locked || currentIndex === null ||
        currentIndex === alphabetData.length - 1;
}

function displayLetter(index, shouldSpeak = false) {
    if (alphabetVoicePlaying || index < 0 || index >= alphabetData.length) return;

    currentIndex = index;
    recordAlphabetProgress(index);
    const [letter, word, emoji] = alphabetData[index];

    letterDisplay.textContent = letter;
    exampleEmoji.textContent = emoji;
    exampleWord.textContent = `${letter} for ${word}`;
    letterCount.textContent = `Letter ${index + 1} of 26`;

    const progress = ((index + 1) / alphabetData.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressTrack.setAttribute("aria-valuenow", index + 1);

    document.querySelectorAll(".letter-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
    });

    if (shouldSpeak) {
        setAlphabetLocked(true);
        speakLetter(index);
    } else {
        setAlphabetLocked(false);
    }
}

function speakLetter(index) {
    if (!("speechSynthesis" in window)) {
        setAlphabetLocked(false);
        return;
    }

    const [letter, word] = alphabetData[index];

    const firstPart = new SpeechSynthesisUtterance(`${letter} for`);
    firstPart.lang = "en-IN";
    firstPart.rate = 0.95;
    firstPart.pitch = 1.0;

    const secondPart = new SpeechSynthesisUtterance(word);
    secondPart.lang = "en-IN";
    secondPart.rate = 0.70;
    secondPart.pitch = 1.0;

    secondPart.onend = () => setAlphabetLocked(false);
    secondPart.onerror = () => setAlphabetLocked(false);

    firstPart.onend = () => {
        if (alphabetVoicePlaying) {
            window.speechSynthesis.speak(secondPart);
        }
    };

    firstPart.onerror = () => setAlphabetLocked(false);

    window.speechSynthesis.speak(firstPart);
}

alphabetData.forEach(([letter, word, emoji], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "letter-choice";

    const pair = document.createElement("span");
    pair.textContent = `${letter} ${letter.toLowerCase()}`;

    const icon = document.createElement("small");
    icon.textContent = emoji;

    button.append(pair, icon);
    button.setAttribute("aria-label", `Learn letter ${letter}`);
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
        displayLetter(index, true);
    });

    alphabetList.appendChild(button);
});

previousButton.addEventListener("click", () => {
    if (currentIndex !== null && currentIndex > 0) displayLetter(currentIndex - 1, true);
});

nextButton.addEventListener("click", () => {
    if (currentIndex !== null && currentIndex < alphabetData.length - 1) {
        displayLetter(currentIndex + 1, true);
    }
});



setAlphabetLocked(false);
