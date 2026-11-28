
const learningData = {
    fruits: [
        {name:"ಸೇಬು", file:"apple", emoji:"🍎", description:"ಸೇಬು ಒಂದು ಸಿಹಿಯಾದ ಮತ್ತು ಗರಿಗರಿಯಾದ ಹಣ್ಣು."},
        {name:"ಬಾಳೆಹಣ್ಣು", file:"banana", emoji:"🍌", description:"ಬಾಳೆಹಣ್ಣು ಹಳದಿ ಬಣ್ಣದ ಮೃದುವಾದ ಸಿಹಿ ಹಣ್ಣು."},
        {name:"ಮಾವು", file:"mango", emoji:"🥭", description:"ಮಾವು ಸಿಹಿಯಾದ ಹಣ್ಣು. ಇದನ್ನು ಹಣ್ಣುಗಳ ರಾಜ ಎಂದು ಕರೆಯುತ್ತಾರೆ."},
        {name:"ಕಿತ್ತಳೆ", file:"orange", emoji:"🍊", description:"ಕಿತ್ತಳೆ ರಸಭರಿತವಾದ ಹಣ್ಣು. ಇದರಲ್ಲಿ ವಿಟಮಿನ್ ಸಿ ಇದೆ."},
        {name:"ದ್ರಾಕ್ಷಿ", file:"grapes", emoji:"🍇", description:"ದ್ರಾಕ್ಷಿ ಚಿಕ್ಕದಾದ ರಸಭರಿತ ಹಣ್ಣು. ಇದು ಗೊಂಚಲಾಗಿ ಬೆಳೆಯುತ್ತದೆ."},
        {name:"ಕಲ್ಲಂಗಡಿ", file:"watermelon", emoji:"🍉", description:"ಕಲ್ಲಂಗಡಿ ದೊಡ್ಡ ಹಣ್ಣು. ಇದರ ಒಳಭಾಗ ಕೆಂಪು ಮತ್ತು ರಸಭರಿತವಾಗಿರುತ್ತದೆ."},
        {name:"ಅನಾನಸ್", file:"pineapple", emoji:"🍍", description:"ಅನಾನಸ್ ಒರಟಾದ ಸಿಪ್ಪೆಯನ್ನು ಹೊಂದಿರುವ ಸಿಹಿ ಹಣ್ಣು."},
        {name:"ಸ್ಟ್ರಾಬೆರಿ", file:"strawberry", emoji:"🍓", description:"ಸ್ಟ್ರಾಬೆರಿ ಚಿಕ್ಕ ಕೆಂಪು ಹಣ್ಣು. ಅದರ ಮೇಲೆ ಸಣ್ಣ ಬೀಜಗಳಿರುತ್ತವೆ."},
        {name:"ಪಪ್ಪಾಯಿ", file:"papaya", emoji:"🧡", description:"ಪಪ್ಪಾಯಿ ಮೃದುವಾದ ಹಣ್ಣು. ಅದರ ಒಳಗೆ ಕಪ್ಪು ಬೀಜಗಳಿರುತ್ತವೆ."},
        {name:"ಪೇರಲೆ", file:"guava", emoji:"🍐", description:"ಪೇರಲೆ ಸುವಾಸನೆಯ ಹಣ್ಣು. ಅದರ ಒಳಭಾಗ ಬಿಳಿ ಅಥವಾ ಗುಲಾಬಿ ಬಣ್ಣದಲ್ಲಿರುತ್ತದೆ."},
        {name:"ದಾಳಿಂಬೆ", file:"pomegranate", emoji:"❤️", description:"ದಾಳಿಂಬೆಯಲ್ಲಿ ಅನೇಕ ಕೆಂಪು ರಸಭರಿತ ಕಾಳುಗಳಿರುತ್ತವೆ."},
        {name:"ಪಿಯರ್", file:"pear", emoji:"🍐", description:"ಪಿಯರ್ ಸಿಹಿಯಾದ ಮತ್ತು ರಸಭರಿತವಾದ ಹಣ್ಣು."},
        {name:"ಪೀಚ್", file:"peach", emoji:"🍑", description:"ಪೀಚ್ ಮೃದುವಾದ ಸಿಪ್ಪೆ ಮತ್ತು ದೊಡ್ಡ ಬೀಜ ಹೊಂದಿರುವ ಹಣ್ಣು."},
        {name:"ಚೆರ್ರಿ", file:"cherry", emoji:"🍒", description:"ಚೆರ್ರಿ ಚಿಕ್ಕ ದುಂಡಗಿನ ಹಣ್ಣು. ಇದು ಸಿಹಿ ಅಥವಾ ಹುಳಿ ರುಚಿಯಿರುತ್ತದೆ."},
        {name:"ಕಿವಿ", file:"kiwi", emoji:"🥝", description:"ಕಿವಿ ಹಣ್ಣಿಗೆ ಕಂದು ಬಣ್ಣದ ಸಿಪ್ಪೆ ಮತ್ತು ಹಸಿರು ಒಳಭಾಗವಿರುತ್ತದೆ."},
        {name:"ನಿಂಬೆ", file:"lemon", emoji:"🍋", description:"ನಿಂಬೆ ಹಳದಿ ಬಣ್ಣದ ಹುಳಿ ಹಣ್ಣು."},
        {name:"ತೆಂಗಿನಕಾಯಿ", file:"coconut", emoji:"🥥", description:"ತೆಂಗಿನಕಾಯಿಗೆ ಗಟ್ಟಿಯಾದ ಸಿಪ್ಪೆ ಮತ್ತು ಒಳಗೆ ಸಿಹಿಯಾದ ನೀರಿರುತ್ತದೆ."},
        {name:"ಡ್ರ್ಯಾಗನ್ ಹಣ್ಣು", file:"dragon-fruit", emoji:"🐉", description:"ಡ್ರ್ಯಾಗನ್ ಹಣ್ಣಿಗೆ ಗುಲಾಬಿ ಸಿಪ್ಪೆ ಮತ್ತು ಸಣ್ಣ ಬೀಜಗಳಿರುವ ಒಳಭಾಗವಿದೆ."},
        {name:"ಹಲಸಿನ ಹಣ್ಣು", file:"jackfruit", emoji:"🍈", description:"ಹಲಸಿನ ಹಣ್ಣು ದೊಡ್ಡದಾಗಿರುತ್ತದೆ. ಅದರ ಒಳಗೆ ಸಿಹಿಯಾದ ಹಳದಿ ತೊಳೆಗಳಿರುತ್ತವೆ."},
        {name:"ಕರ್ಬೂಜ", file:"muskmelon", emoji:"🍈", description:"ಕರ್ಬೂಜ ಸಿಹಿಯಾದ ಮತ್ತು ರಸಭರಿತವಾದ ಹಣ್ಣು."}
    ],
    vegetables: [
        {name:"ಕ್ಯಾರೆಟ್", file:"carrot", emoji:"🥕", description:"ಕ್ಯಾರೆಟ್ ಕಿತ್ತಳೆ ಬಣ್ಣದ ಗರಿಗರಿಯಾದ ತರಕಾರಿ. ಇದು ಮಣ್ಣಿನೊಳಗೆ ಬೆಳೆಯುತ್ತದೆ."},
        {name:"ಆಲೂಗಡ್ಡೆ", file:"potato", emoji:"🥔", description:"ಆಲೂಗಡ್ಡೆ ಮಣ್ಣಿನೊಳಗೆ ಬೆಳೆಯುವ ತರಕಾರಿ. ಇದರಿಂದ ಅನೇಕ ಅಡುಗೆಗಳನ್ನು ಮಾಡುತ್ತಾರೆ."},
        {name:"ಟೊಮೇಟೊ", file:"tomato", emoji:"🍅", description:"ಟೊಮೇಟೊ ರಸಭರಿತವಾದ ಕೆಂಪು ತರಕಾರಿ."},
        {name:"ಈರುಳ್ಳಿ", file:"onion", emoji:"🧅", description:"ಈರುಳ್ಳಿಗೆ ಹಲವು ಪದರಗಳಿರುತ್ತವೆ. ಇದು ಅಡುಗೆಗೆ ರುಚಿ ನೀಡುತ್ತದೆ."},
        {name:"ಎಲೆಕೋಸು", file:"cabbage", emoji:"🥬", description:"ಎಲೆಕೋಸು ಒಂದರ ಮೇಲೊಂದು ಜೋಡಿಸಲಾದ ಹಸಿರು ಎಲೆಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ."},
        {name:"ಹೂಕೋಸು", file:"cauliflower", emoji:"🥦", description:"ಹೂಕೋಸು ಬಿಳಿ ಬಣ್ಣದ ಹೂವಿನಂತಹ ಭಾಗವನ್ನು ಹೊಂದಿರುತ್ತದೆ."},
        {name:"ಬದನೆಕಾಯಿ", file:"brinjal", emoji:"🍆", description:"ಬದನೆಕಾಯಿ ಸಾಮಾನ್ಯವಾಗಿ ನೇರಳೆ ಬಣ್ಣದಲ್ಲಿರುತ್ತದೆ."},
        {name:"ಪಾಲಕ್ ಸೊಪ್ಪು", file:"spinach", emoji:"🥬", description:"ಪಾಲಕ್ ಸೊಪ್ಪು ಹಸಿರು ಎಲೆಗಳ ತರಕಾರಿ. ಇದರಲ್ಲಿ ಪೋಷಕಾಂಶಗಳಿವೆ."},
        {name:"ಸೌತೆಕಾಯಿ", file:"cucumber", emoji:"🥒", description:"ಸೌತೆಕಾಯಿ ಹಸಿರು ಬಣ್ಣದ ತರಕಾರಿ. ಇದರಲ್ಲಿ ನೀರು ಹೆಚ್ಚಾಗಿರುತ್ತದೆ."},
        {name:"ಬ್ರೊಕೋಲಿ", file:"broccoli", emoji:"🥦", description:"ಬ್ರೊಕೋಲಿ ಮರದ ಆಕಾರದಂತೆ ಕಾಣುವ ಹಸಿರು ತರಕಾರಿ."},
        {name:"ದಪ್ಪ ಮೆಣಸಿನಕಾಯಿ", file:"capsicum", emoji:"🫑", description:"ದಪ್ಪ ಮೆಣಸಿನಕಾಯಿ ಗರಿಗರಿಯಾದ ತರಕಾರಿ. ಇದು ಹಲವು ಬಣ್ಣಗಳಲ್ಲಿ ಸಿಗುತ್ತದೆ."},
        {name:"ಕುಂಬಳಕಾಯಿ", file:"pumpkin", emoji:"🎃", description:"ಕುಂಬಳಕಾಯಿ ದೊಡ್ಡ ತರಕಾರಿ. ಇದರ ಒಳಭಾಗ ಕಿತ್ತಳೆ ಬಣ್ಣದಲ್ಲಿರುತ್ತದೆ."},
        {name:"ಮೂಲಂಗಿ", file:"radish", emoji:"🥕", description:"ಮೂಲಂಗಿ ಮಣ್ಣಿನೊಳಗೆ ಬೆಳೆಯುವ ಗರಿಗರಿಯಾದ ತರಕಾರಿ."},
        {name:"ಬೀಟ್‌ರೂಟ್", file:"beetroot", emoji:"🫜", description:"ಬೀಟ್‌ರೂಟ್ ಗಾಢ ಕೆಂಪು ಬಣ್ಣದ ಬೇರು ತರಕಾರಿ."},
        {name:"ಹಸಿರು ಬೀನ್ಸ್", file:"beans", emoji:"🫘", description:"ಬೀನ್ಸ್ ಹಸಿರು ಕಾಯಿಗಳಲ್ಲಿ ಸಣ್ಣ ಬೀಜಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ."},
        {name:"ಬಟಾಣಿ", file:"peas", emoji:"🫛", description:"ಬಟಾಣಿ ಹಸಿರು ಬಣ್ಣದ ಸಣ್ಣ ಬೀಜಗಳು. ಅವು ಕಾಯಿಯೊಳಗೆ ಬೆಳೆಯುತ್ತವೆ."},
        {name:"ಜೋಳ", file:"corn", emoji:"🌽", description:"ಜೋಳ ಹಳದಿ ಕಾಳುಗಳನ್ನು ಹೊಂದಿರುವ ತರಕಾರಿ."},
        {name:"ಬೆಳ್ಳುಳ್ಳಿ", file:"garlic", emoji:"🧄", description:"ಬೆಳ್ಳುಳ್ಳಿಯಲ್ಲಿ ಸಣ್ಣ ಎಸಳುಗಳಿರುತ್ತವೆ. ಇದು ಅಡುಗೆಗೆ ರುಚಿ ನೀಡುತ್ತದೆ."},
        {name:"ಶುಂಠಿ", file:"ginger", emoji:"🫚", description:"ಶುಂಠಿ ಒಂದು ಬೇರು. ಇದನ್ನು ಅಡುಗೆಗೆ ಮತ್ತು ಪಾನೀಯಗಳಿಗೆ ಬಳಸುತ್ತಾರೆ."},
        {name:"ಸಿಹಿ ಗೆಣಸು", file:"sweet-potato", emoji:"🍠", description:"ಸಿಹಿ ಗೆಣಸು ಮಣ್ಣಿನೊಳಗೆ ಬೆಳೆಯುವ ಸಿಹಿಯಾದ ಬೇರು ತರಕಾರಿ."}
    ]
};

let currentCategory = "fruits";
let currentIndex = -1;
let currentAudio = null;
let audioSequence = 0;
let voicePlaying = false;
const explored = {fruits: new Set(), vegetables: new Set()};

const itemGrid = document.getElementById("itemGrid");
const itemVisual = document.getElementById("itemVisual");
const itemName = document.getElementById("itemName");
const itemDescription = document.getElementById("itemDescription");
const itemCount = document.getElementById("itemCount");
const previousButton = document.getElementById("previousItem");
const nextButton = document.getElementById("nextItem");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
const fruitsTab = document.getElementById("fruitsTab");
const vegetablesTab = document.getElementById("vegetablesTab");
const selectorTitle = document.getElementById("selectorTitle");

function stopAudio() {
    audioSequence++;
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
    setVoiceLock(false);
}

function setVoiceLock(locked) {
    voicePlaying = locked;
    itemGrid.querySelectorAll(".animal-choice").forEach(button => {
        button.disabled = locked;
    });
    previousButton.disabled = locked || currentIndex <= 0;
    nextButton.disabled = locked || currentIndex >= learningData[currentCategory].length - 1;
    fruitsTab.disabled = locked;
    vegetablesTab.disabled = locked;
}

function updateProgress() {
    const count = explored[currentCategory].size;
    const total = learningData[currentCategory].length;
    progressFill.style.width = `${count / total * 100}%`;
    progressLabel.textContent = `${count} / ${total} ಕಲಿತಿದ್ದೀರಿ`;
}

function speakItem(item) {
    stopAudio();
    const sequence = ++audioSequence;
    const audio = new Audio(`/static/audio/kannada_fruits/${currentCategory}-${item.file}.mp3`);
    currentAudio = audio;
    audio.volume = 0.9;
    setVoiceLock(true);

    const finish = () => {
        if (sequence === audioSequence) {
            currentAudio = null;
            setVoiceLock(false);
        }
    };

    audio.addEventListener("ended", finish, {once:true});
    audio.addEventListener("error", finish, {once:true});
    audio.play().catch(finish);
}

function showItem(index) {
    const list = learningData[currentCategory];
    if (voicePlaying || index < 0 || index >= list.length) return;

    currentIndex = index;
    const item = list[index];
    explored[currentCategory].add(index);

    itemVisual.innerHTML = "";
    const photo = document.createElement("img");
    photo.src = `/static/images/${currentCategory}/${item.file}.png`;
    photo.alt = item.name;
    photo.className = "animal-photo";
    photo.onerror = () => { itemVisual.textContent = item.emoji; };
    itemVisual.appendChild(photo);

    itemVisual.setAttribute("aria-label", item.name);
    itemName.textContent = item.name;
    itemDescription.textContent = item.description;
    itemCount.textContent = `${index + 1} / ${list.length}`;

    itemGrid.querySelectorAll(".animal-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
    });

    updateProgress();
    setVoiceLock(false);
    speakItem(item);
}

function renderGrid() {
    itemGrid.innerHTML = "";
    learningData[currentCategory].forEach((item, index) => {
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
    stopAudio();
    currentCategory = category;
    currentIndex = -1;

    fruitsTab.classList.toggle("active", category === "fruits");
    vegetablesTab.classList.toggle("active", category === "vegetables");
    fruitsTab.setAttribute("aria-pressed", String(category === "fruits"));
    vegetablesTab.setAttribute("aria-pressed", String(category === "vegetables"));

    selectorTitle.textContent = category === "fruits"
        ? "ಒಂದು ಹಣ್ಣನ್ನು ಆಯ್ಕೆಮಾಡಿ"
        : "ಒಂದು ತರಕಾರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ";

    itemVisual.textContent = category === "fruits" ? "🍎" : "🥕";
    itemName.textContent = category === "fruits" ? "ಹಣ್ಣುಗಳ ಲೋಕಕ್ಕೆ ಸ್ವಾಗತ!" : "ತರಕಾರಿಗಳ ಲೋಕಕ್ಕೆ ಸ್ವಾಗತ!";
    itemDescription.textContent = category === "fruits"
        ? "ಕಲಿಯಲು ಕೆಳಗಿನ ಪಟ್ಟಿಯಿಂದ ಒಂದು ಹಣ್ಣನ್ನು ಆಯ್ಕೆಮಾಡಿ."
        : "ಕಲಿಯಲು ಕೆಳಗಿನ ಪಟ್ಟಿಯಿಂದ ಒಂದು ತರಕಾರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.";
    itemCount.textContent = category === "fruits" ? "ಹಣ್ಣನ್ನು ಆಯ್ಕೆಮಾಡಿ" : "ತರಕಾರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ";

    renderGrid();
    updateProgress();
    setVoiceLock(false);
}

fruitsTab.addEventListener("click", () => switchCategory("fruits"));
vegetablesTab.addEventListener("click", () => switchCategory("vegetables"));
previousButton.addEventListener("click", () => showItem(currentIndex - 1));
nextButton.addEventListener("click", () => showItem(currentIndex + 1));
window.addEventListener("beforeunload", stopAudio);

renderGrid();
updateProgress();
setVoiceLock(false);
