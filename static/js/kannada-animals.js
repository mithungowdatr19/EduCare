"use strict";

const learningData = {
    animals: [
        {name:"ಸಿಂಹ", file:"lion", emoji:"🦁", description:"ಸಿಂಹವನ್ನು ಕಾಡಿನ ರಾಜ ಎಂದು ಕರೆಯುತ್ತಾರೆ. ಅದಕ್ಕೆ ದೊಡ್ಡ ಕೇಶರಾಶಿ ಇರುತ್ತದೆ. ಅದು ಜೋರಾಗಿ ಗರ್ಜಿಸುತ್ತದೆ."},
        {name:"ಆನೆ", file:"elephant", emoji:"🐘", description:"ಆನೆ ಬಹಳ ದೊಡ್ಡ ಪ್ರಾಣಿ. ಅದಕ್ಕೆ ಉದ್ದವಾದ ಸೊಂಡಿಲು ಮತ್ತು ದೊಡ್ಡ ಕಿವಿಗಳಿವೆ."},
        {name:"ಹುಲಿ", file:"tiger", emoji:"🐅", description:"ಹುಲಿ ಕಾಡಿನಲ್ಲಿ ವಾಸಿಸುವ ಪ್ರಾಣಿ. ಅದರ ದೇಹದ ಮೇಲೆ ಕಪ್ಪು ಪಟ್ಟೆಗಳಿರುತ್ತವೆ."},
        {name:"ಜಿರಾಫೆ", file:"giraffe", emoji:"🦒", description:"ಜಿರಾಫೆಗೆ ಬಹಳ ಉದ್ದವಾದ ಕುತ್ತಿಗೆ ಇರುತ್ತದೆ. ಅದು ಎತ್ತರದ ಮರಗಳ ಎಲೆಗಳನ್ನು ತಿನ್ನುತ್ತದೆ."},
        {name:"ಕೋತಿ", file:"monkey", emoji:"🐒", description:"ಕೋತಿ ಮರಗಳನ್ನು ಹತ್ತುತ್ತದೆ. ಅದು ಬಾಳೆಹಣ್ಣು ಸೇರಿದಂತೆ ಹಣ್ಣುಗಳನ್ನು ತಿನ್ನುತ್ತದೆ."},
        {name:"ನಾಯಿ", file:"dog", emoji:"🐕", description:"ನಾಯಿ ಮನುಷ್ಯನ ಸ್ನೇಹಿತ. ಅದು ಮನೆಯನ್ನು ಕಾಯುತ್ತದೆ ಮತ್ತು ನಿಷ್ಠಾವಂತ ಸಾಕುಪ್ರಾಣಿಯಾಗಿದೆ."},
        {name:"ಬೆಕ್ಕು", file:"cat", emoji:"🐈", description:"ಬೆಕ್ಕು ಒಂದು ಮುದ್ದಾದ ಸಾಕುಪ್ರಾಣಿ. ಅದು ಆಟವಾಡಲು ಇಷ್ಟಪಡುತ್ತದೆ."},
        {name:"ಹಸು", file:"cow", emoji:"🐄", description:"ಹಸು ಒಂದು ಸಾಕುಪ್ರಾಣಿ. ಅದು ನಮಗೆ ಹಾಲನ್ನು ನೀಡುತ್ತದೆ."},
        {name:"ಕುದುರೆ", file:"horse", emoji:"🐎", description:"ಕುದುರೆ ಬಲವಾದ ಪ್ರಾಣಿ. ಅದು ಬಹಳ ವೇಗವಾಗಿ ಓಡಬಲ್ಲದು."},
        {name:"ಮೊಲ", file:"rabbit", emoji:"🐇", description:"ಮೊಲಕ್ಕೆ ಉದ್ದವಾದ ಕಿವಿಗಳಿವೆ. ಅದು ಕ್ಯಾರೆಟ್ ತಿನ್ನಲು ಇಷ್ಟಪಡುತ್ತದೆ."},
        {name:"ಕರಡಿ", file:"bear", emoji:"🐻", description:"ಕರಡಿ ದೊಡ್ಡ ಕಾಡುಪ್ರಾಣಿ. ಅದರ ದೇಹದ ಮೇಲೆ ದಪ್ಪವಾದ ಕೂದಲು ಇರುತ್ತದೆ."},
        {name:"ಜಿಂಕೆ", file:"deer", emoji:"🦌", description:"ಜಿಂಕೆ ಸುಂದರವಾದ ಮತ್ತು ಶಾಂತ ಸ್ವಭಾವದ ಪ್ರಾಣಿ. ಕೆಲವು ಜಿಂಕೆಗಳಿಗೆ ಕೊಂಬುಗಳಿರುತ್ತವೆ."},
        {name:"ನರಿ", file:"fox", emoji:"🦊", description:"ನರಿಗೆ ದಟ್ಟವಾದ ಬಾಲವಿರುತ್ತದೆ. ಅದು ಚುರುಕಾದ ಪ್ರಾಣಿಯಾಗಿದೆ."},
        {name:"ಕುರಿ", file:"sheep", emoji:"🐑", description:"ಕುರಿಯ ದೇಹದ ಮೇಲೆ ಮೃದುವಾದ ಉಣ್ಣೆ ಇರುತ್ತದೆ. ಉಣ್ಣೆಯಿಂದ ಬಟ್ಟೆಗಳನ್ನು ತಯಾರಿಸುತ್ತಾರೆ."},
        {name:"ಮೇಕೆ", file:"goat", emoji:"🐐", description:"ಮೇಕೆ ಸಾಕುಪ್ರಾಣಿ. ಅದು ಎಲೆಗಳು ಮತ್ತು ಹುಲ್ಲನ್ನು ತಿನ್ನುತ್ತದೆ."},
        {name:"ಹಂದಿ", file:"pig", emoji:"🐖", description:"ಹಂದಿಗೆ ದುಂಡಗಿನ ದೇಹ ಮತ್ತು ಸುರುಳಿಯಾಕಾರದ ಬಾಲವಿರುತ್ತದೆ."},
        {name:"ಜೀಬ್ರಾ", file:"zebra", emoji:"🦓", description:"ಜೀಬ್ರಾ ಕುದುರೆಯಂತೆ ಕಾಣುತ್ತದೆ. ಅದರ ದೇಹದ ಮೇಲೆ ಕಪ್ಪು ಮತ್ತು ಬಿಳಿ ಪಟ್ಟೆಗಳಿರುತ್ತವೆ."},
        {name:"ಕಾಂಗರೂ", file:"kangaroo", emoji:"🦘", description:"ಕಾಂಗರೂ ದೂರಕ್ಕೆ ಜಿಗಿಯಬಲ್ಲದು. ಅದರ ಹೊಟ್ಟೆಯ ಚೀಲದಲ್ಲಿ ಮರಿ ಇರುತ್ತದೆ."},
        {name:"ಪಾಂಡಾ", file:"panda", emoji:"🐼", description:"ಪಾಂಡಾ ಕಪ್ಪು ಮತ್ತು ಬಿಳಿ ಬಣ್ಣದ ಕರಡಿಯಾಗಿದೆ. ಅದು ಬಿದಿರನ್ನು ತಿನ್ನುತ್ತದೆ."},
        {name:"ಒಂಟೆ", file:"camel", emoji:"🐪", description:"ಒಂಟೆ ಮರುಭೂಮಿಯಲ್ಲಿ ವಾಸಿಸುತ್ತದೆ. ಅದು ನೀರಿಲ್ಲದೆ ಬಹಳ ಸಮಯ ಪ್ರಯಾಣಿಸಬಲ್ಲದು."}
    ],

    birds: [
        {name:"ಗಿಳಿ", file:"parrot", emoji:"🦜", description:"ಗಿಳಿ ಬಣ್ಣಬಣ್ಣದ ಸುಂದರ ಪಕ್ಷಿ. ಕೆಲವು ಗಿಳಿಗಳು ಮನುಷ್ಯರ ಮಾತನ್ನು ಅನುಕರಿಸುತ್ತವೆ."},
        {name:"ನವಿಲು", file:"peacock", emoji:"🦚", description:"ನವಿಲು ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಪಕ್ಷಿ. ಅದರ ಸುಂದರವಾದ ಬಣ್ಣಬಣ್ಣದ ಗರಿಗಳು ಪ್ರಸಿದ್ಧವಾಗಿವೆ."},
        {name:"ಹದ್ದು", file:"eagle", emoji:"🦅", description:"ಹದ್ದು ಬಲವಾದ ಪಕ್ಷಿ. ಅದಕ್ಕೆ ಚೂಪಾದ ದೃಷ್ಟಿ ಮತ್ತು ಬಲವಾದ ರೆಕ್ಕೆಗಳಿವೆ."},
        {name:"ಗೂಬೆ", file:"owl", emoji:"🦉", description:"ಗೂಬೆಗೆ ದೊಡ್ಡ ಕಣ್ಣುಗಳಿವೆ. ಅದು ಸಾಮಾನ್ಯವಾಗಿ ರಾತ್ರಿಯಲ್ಲಿ ಚಟುವಟಿಕೆಯಿಂದಿರುತ್ತದೆ."},
        {name:"ಬಾತುಕೋಳಿ", file:"duck", emoji:"🦆", description:"ಬಾತುಕೋಳಿ ನೀರಿನಲ್ಲಿ ವಾಸಿಸುವ ಪಕ್ಷಿ. ಅದಕ್ಕೆ ಅಗಲವಾದ ಕೊಕ್ಕು ಮತ್ತು ಜಾಲಪಾದಗಳಿವೆ."},
        {name:"ಕೋಳಿ", file:"chicken", emoji:"🐔", description:"ಕೋಳಿ ಸಾಕುಪಕ್ಷಿ. ಅದು ಮೊಟ್ಟೆಗಳನ್ನು ಇಡುತ್ತದೆ."},
        {name:"ಹುಂಜ", file:"rooster", emoji:"🐓", description:"ಹುಂಜ ಗಂಡು ಕೋಳಿ. ಅದು ಬೆಳಿಗ್ಗೆ ಜೋರಾಗಿ ಕೂಗುತ್ತದೆ."},
        {name:"ಹಂಸ", file:"swan", emoji:"🦢", description:"ಹಂಸ ಸುಂದರವಾದ ಜಲಪಕ್ಷಿ. ಅದಕ್ಕೆ ಉದ್ದವಾದ ಕುತ್ತಿಗೆ ಇರುತ್ತದೆ."},
        {name:"ಪೆಂಗ್ವಿನ್", file:"penguin", emoji:"🐧", description:"ಪೆಂಗ್ವಿನ್ ಹಾರಲು ಸಾಧ್ಯವಿಲ್ಲ. ಆದರೆ ಅದು ನೀರಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ಈಜುತ್ತದೆ."},
        {name:"ರಾಜಹಂಸ", file:"flamingo", emoji:"🦩", description:"ರಾಜಹಂಸ ಉದ್ದವಾದ ಕಾಲುಗಳನ್ನು ಹೊಂದಿರುವ ಗುಲಾಬಿ ಬಣ್ಣದ ಪಕ್ಷಿ."},
        {name:"ಪಾರಿವಾಳ", file:"pigeon", emoji:"🕊️", description:"ಪಾರಿವಾಳ ಸಾಮಾನ್ಯವಾಗಿ ನಮ್ಮ ಸುತ್ತಮುತ್ತ ಕಾಣುವ ಪಕ್ಷಿ."},
        {name:"ಗುಬ್ಬಚ್ಚಿ", file:"sparrow", emoji:"🐦", description:"ಗುಬ್ಬಚ್ಚಿ ಚಿಕ್ಕ ಪಕ್ಷಿ. ಅದು ಮನೆಗಳ ಹತ್ತಿರ ವಾಸಿಸುತ್ತದೆ."},
        {name:"ಕಾಗೆ", file:"crow", emoji:"🐦‍⬛", description:"ಕಾಗೆ ಕಪ್ಪು ಬಣ್ಣದ ಬುದ್ಧಿವಂತ ಪಕ್ಷಿ. ಅದು ಕಾ ಕಾ ಎಂದು ಕೂಗುತ್ತದೆ."},
        {name:"ಮಿಂಚುಳ್ಳಿ", file:"kingfisher", emoji:"🐦", description:"ಮಿಂಚುಳ್ಳಿ ಬಣ್ಣಬಣ್ಣದ ಪಕ್ಷಿ. ಅದು ನೀರಿನಿಂದ ಮೀನುಗಳನ್ನು ಹಿಡಿಯುತ್ತದೆ."},
        {name:"ಮರಕುಟಿಗ", file:"woodpecker", emoji:"🪶", description:"ಮರಕುಟಿಗ ತನ್ನ ಬಲವಾದ ಕೊಕ್ಕಿನಿಂದ ಮರದ ಕಾಂಡವನ್ನು ಕುಟ್ಟುತ್ತದೆ."},
        {name:"ಟರ್ಕಿ ಕೋಳಿ", file:"turkey", emoji:"🦃", description:"ಟರ್ಕಿ ಕೋಳಿ ದೊಡ್ಡ ಪಕ್ಷಿ. ಅದಕ್ಕೆ ಬೀಸಣಿಗೆಯಂತೆ ಹರಡುವ ಬಾಲವಿದೆ."},
        {name:"ಹಮ್ಮಿಂಗ್ ಬರ್ಡ್", file:"hummingbird", emoji:"🐦", description:"ಹಮ್ಮಿಂಗ್ ಬರ್ಡ್ ಬಹಳ ಚಿಕ್ಕ ಪಕ್ಷಿ. ಅದು ಹೂವಿನ ಹತ್ತಿರ ಗಾಳಿಯಲ್ಲಿ ಒಂದೇ ಜಾಗದಲ್ಲಿ ನಿಲ್ಲಬಲ್ಲದು."},
        {name:"ಉಷ್ಟ್ರಪಕ್ಷಿ", file:"ostrich", emoji:"🪶", description:"ಉಷ್ಟ್ರಪಕ್ಷಿ ಬಹಳ ದೊಡ್ಡ ಪಕ್ಷಿ. ಅದು ಹಾರಲಾರದು, ಆದರೆ ವೇಗವಾಗಿ ಓಡಬಲ್ಲದು."},
        {name:"ಕೊಕ್ಕರೆ", file:"crane", emoji:"🪶", description:"ಕೊಕ್ಕರೆ ಉದ್ದವಾದ ಕಾಲು ಮತ್ತು ಕುತ್ತಿಗೆಯನ್ನು ಹೊಂದಿರುವ ಪಕ್ಷಿ."},
        {name:"ಟೂಕನ್", file:"toucan", emoji:"🐦", description:"ಟೂಕನ್ ದೊಡ್ಡ ಮತ್ತು ಬಣ್ಣಬಣ್ಣದ ಕೊಕ್ಕನ್ನು ಹೊಂದಿರುವ ಉಷ್ಣವಲಯದ ಪಕ್ಷಿ."}
    ]
};

let currentCategory = "animals";
let currentIndex = -1;
let voicePlaying = false;
let speechSequence = 0;

const explored = {
    animals: new Set(),
    birds: new Set()
};

const itemGrid = document.getElementById("itemGrid");
const itemVisual = document.getElementById("itemVisual");
const itemName = document.getElementById("itemName");
const itemDescription = document.getElementById("itemDescription");
const itemCount = document.getElementById("itemCount");
const previousButton = document.getElementById("previousItem");
const nextButton = document.getElementById("nextItem");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
const animalsTab = document.getElementById("animalsTab");
const birdsTab = document.getElementById("birdsTab");
const selectorTitle = document.getElementById("selectorTitle");

function setVoiceLock(locked) {
    voicePlaying = locked;

    itemGrid.querySelectorAll(".animal-choice").forEach(button => {
        button.disabled = locked;
    });

    previousButton.disabled = locked || currentIndex <= 0;
    nextButton.disabled = locked ||
        currentIndex >= learningData[currentCategory].length - 1;

    animalsTab.disabled = locked;
    birdsTab.disabled = locked;
}

function updateProgress() {
    const total = learningData[currentCategory].length;
    const count = explored[currentCategory].size;

    progressFill.style.width = `${(count / total) * 100}%`;
    progressLabel.textContent = `${count} / ${total} ಕಲಿತಿದ್ದೀರಿ`;
}


let currentAudio = null;

function stopKannadaAudio() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
    speechSequence++;
    setVoiceLock(false);
}

function speakItem(item) {
    stopKannadaAudio();

    const sequence = ++speechSequence;
    const audio = new Audio(
        `/static/audio/kannada_animals/${item.file}.mp3`
    );

    currentAudio = audio;
    setVoiceLock(true);

    const finish = () => {
        if (sequence === speechSequence) {
            currentAudio = null;
            setVoiceLock(false);
        }
    };

    audio.addEventListener("ended", finish, { once: true });
    audio.addEventListener("error", () => {
        finish();
        console.error("Kannada audio could not be loaded:", item.file);
    }, { once: true });

    audio.play().catch(error => {
        finish();
        console.error("Kannada audio playback failed:", error);
    });
}


function showItem(index) {
    const items = learningData[currentCategory];

    if (index < 0 || index >= items.length || voicePlaying) return;

    currentIndex = index;

    const item = items[index];
    explored[currentCategory].add(index);

    itemVisual.replaceChildren();

    const photo = document.createElement("img");
    photo.src = `/static/images/animals/${item.file}.png`;
    photo.alt = item.name;
    photo.className = "animal-photo";

    photo.onerror = () => {
        itemVisual.textContent = item.emoji;
    };

    itemVisual.appendChild(photo);
    itemVisual.setAttribute("aria-label", item.name);

    itemName.textContent = item.name;
    itemDescription.textContent = item.description;
    itemCount.textContent = `${index + 1} / ${items.length}`;

    itemGrid.querySelectorAll(".animal-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
    });

    updateProgress();
    setVoiceLock(false);
    speakItem(item);
}

function renderGrid() {
    const items = learningData[currentCategory];
    itemGrid.innerHTML = "";

    items.forEach((item, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "animal-choice";
        button.textContent = `${item.emoji} ${item.name}`;
        button.setAttribute("aria-pressed", String(index === currentIndex));

        button.addEventListener("click", () => showItem(index));

        itemGrid.appendChild(button);
    });
}

function switchCategory(category) {
    if (voicePlaying) return;

    stopKannadaAudio();

    currentCategory = category;
    currentIndex = -1;

    animalsTab.classList.toggle("active", category === "animals");
    birdsTab.classList.toggle("active", category === "birds");

    animalsTab.setAttribute("aria-pressed", String(category === "animals"));
    birdsTab.setAttribute("aria-pressed", String(category === "birds"));

    selectorTitle.textContent =
        category === "animals"
            ? "ಒಂದು ಪ್ರಾಣಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ"
            : "ಒಂದು ಪಕ್ಷಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ";

    itemCount.textContent =
        category === "animals"
            ? "20 ಪ್ರಾಣಿಗಳನ್ನು ತಿಳಿಯಿರಿ"
            : "20 ಪಕ್ಷಿಗಳನ್ನು ತಿಳಿಯಿರಿ";

    itemVisual.textContent = category === "animals" ? "🐾" : "🪶";

    itemName.textContent =
        category === "animals" ? "ಪ್ರಾಣಿಗಳನ್ನು ತಿಳಿಯೋಣ!" : "ಪಕ್ಷಿಗಳನ್ನು ತಿಳಿಯೋಣ!";

    itemDescription.textContent =
        category === "animals"
            ? "ಪ್ರಾಣಿಯ ಹೆಸರು ಮತ್ತು ಅದರ ವಿಶೇಷತೆಗಳನ್ನು ತಿಳಿಯಲು ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ."
            : "ಪಕ್ಷಿಯ ಹೆಸರು ಮತ್ತು ಅದರ ವಿಶೇಷತೆಗಳನ್ನು ತಿಳಿಯಲು ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ.";

    renderGrid();
    updateProgress();
    setVoiceLock(false);
}

animalsTab.addEventListener("click", () => switchCategory("animals"));
birdsTab.addEventListener("click", () => switchCategory("birds"));

previousButton.addEventListener("click", () => showItem(currentIndex - 1));
nextButton.addEventListener("click", () => showItem(currentIndex + 1));

window.addEventListener("beforeunload", () => {
    stopKannadaAudio();
});

renderGrid();
updateProgress();

previousButton.disabled = true;
nextButton.disabled = true;
