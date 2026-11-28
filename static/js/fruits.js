const learningData = {
    fruits: [
        ["Apple","🍎","An apple is a crunchy fruit. It can be red, green or yellow."],
        ["Banana","🍌","A banana is a soft and sweet yellow fruit."],
        ["Mango","🥭","Mango is a sweet tropical fruit. It is called the king of fruits."],
        ["Orange","🍊","An orange is a juicy citrus fruit rich in vitamin C."],
        ["Grapes","🍇","Grapes are small, juicy fruits that grow in bunches."],
        ["Watermelon","🍉","Watermelon is a large fruit with red juicy flesh."],
        ["Pineapple","🍍","Pineapple is a tropical fruit with a rough outer skin."],
        ["Strawberry","🍓","Strawberry is a small red fruit with tiny seeds."],
        ["Papaya","🧡","Papaya is a soft tropical fruit with black seeds inside."],
        ["Guava","🍐","Guava is a fragrant fruit that can have white or pink flesh."],
        ["Pomegranate","🍎","Pomegranate contains many juicy red seeds."],
        ["Pear","🍐","A pear is a sweet fruit with a soft juicy inside."],
        ["Peach","🍑","A peach is a soft fruit with fuzzy skin and a large seed."],
        ["Cherry","🍒","Cherries are small round fruits with a sweet or sour taste."],
        ["Kiwi","🥝","Kiwi is a small fruit with brown skin and green flesh."],
        ["Lemon","🍋","Lemon is a sour yellow citrus fruit."],
        ["Coconut","🥥","Coconut has a hard shell and refreshing water inside."],
        ["Dragon Fruit","🐉","Dragon fruit has bright pink skin and soft flesh with tiny seeds."],
        ["Jackfruit","🍈","Jackfruit is a very large fruit with sweet yellow pieces inside."],
        ["Muskmelon","🍈","Muskmelon is a sweet fruit with a juicy orange or green inside."]
    ],
    vegetables: [
        ["Carrot","🥕","Carrot is a crunchy orange vegetable that grows underground."],
        ["Potato","🥔","Potato is a starchy vegetable that grows underground."],
        ["Tomato","🍅","Tomato is a juicy red food used in many dishes."],
        ["Onion","🧅","Onion is a vegetable with layers that add flavour to food."],
        ["Cabbage","🥬","Cabbage is a leafy vegetable with tightly packed leaves."],
        ["Cauliflower","🥦","Cauliflower has a white head made of many small florets."],
        ["Brinjal","🍆","Brinjal is a vegetable that is often purple in colour."],
        ["Spinach","🥬","Spinach is a green leafy vegetable rich in nutrients."],
        ["Cucumber","🥒","Cucumber is a refreshing green vegetable with lots of water."],
        ["Broccoli","🥦","Broccoli is a green vegetable with a tree-like shape."],
        ["Capsicum","🫑","Capsicum is a crunchy vegetable that comes in different colours."],
        ["Pumpkin","🎃","Pumpkin is a large vegetable with orange flesh."],
        ["Radish","🥕","Radish is a crunchy root vegetable that can be white or red."],
        ["Beetroot","🫜","Beetroot is a deep red root vegetable."],
        ["Beans","🫘","Beans are green pods that contain small seeds."],
        ["Peas","🫛","Peas are small green seeds that grow inside pods."],
        ["Corn","🌽","Corn is a yellow vegetable that grows on a cob."],
        ["Garlic","🧄","Garlic is made of small cloves and adds flavour to food."],
        ["Ginger","🫚","Ginger is a root used to add flavour to food."],
        ["Sweet Potato","🍠","Sweet potato is a sweet root vegetable that grows underground."]
    ]
};

const emojis = Object.fromEntries(
    Object.entries(learningData).map(([category, items]) =>
        [category, items.map(item => item[1])]
    )
);

const items = Object.fromEntries(
    Object.entries(learningData).map(([category, list]) =>
        [category, list.map(([name, emoji, description]) => ({name, emoji, description}))]
    )
);

let currentCategory = "fruits";
let currentIndex = -1;
let voicePlaying = false;
let speechSequence = 0;

const explored = {fruits: new Set(), vegetables: new Set()};

async function recordFruitVegetableProgress(category, index) {
    const itemIndex = category === "vegetables" ? index + 20 : index;

    try {
        const response = await fetch("/api/lesson-progress/item", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({
                language: "english",
                category: "fruits_vegetables",
                item_key: String(itemIndex)
            })
        });

        if (!response.ok) {
            console.error("Could not save fruit/vegetable progress:", response.status);
        }
    } catch (error) {
        console.error("Fruit/vegetable progress network error:", error);
    }
}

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

function setVoiceLock(locked) {
    voicePlaying = locked;
    itemGrid.querySelectorAll(".animal-choice").forEach(button => button.disabled = locked);
    previousButton.disabled = locked || currentIndex <= 0;
    nextButton.disabled = locked || currentIndex >= items[currentCategory].length - 1;
    fruitsTab.disabled = locked;
    vegetablesTab.disabled = locked;
}

function updateProgress() {
    const count = explored[currentCategory].size;
    progressFill.style.width = `${count / items[currentCategory].length * 100}%`;
    progressLabel.textContent = `${count} of ${items[currentCategory].length} explored`;
}

function speakItem(item) {
    if (!("speechSynthesis" in window)) {
        setVoiceLock(false);
        return;
    }

    window.speechSynthesis.cancel();
    const sequence = ++speechSequence;
    setVoiceLock(true);

    const nameSpeech = new SpeechSynthesisUtterance(item.name);
    nameSpeech.lang = "en-IN";
    nameSpeech.rate = 0.9;

    const descriptionSpeech = new SpeechSynthesisUtterance(item.description);
    descriptionSpeech.lang = "en-IN";
    descriptionSpeech.rate = 0.85;

    const unlock = () => {
        if (sequence === speechSequence) setVoiceLock(false);
    };

    nameSpeech.onend = () => {
        if (sequence === speechSequence) window.speechSynthesis.speak(descriptionSpeech);
    };
    nameSpeech.onerror = unlock;
    descriptionSpeech.onend = unlock;
    descriptionSpeech.onerror = unlock;

    window.speechSynthesis.speak(nameSpeech);
}

function showItem(index) {
    const list = items[currentCategory];
    if (voicePlaying || index < 0 || index >= list.length) return;

    currentIndex = index;
    const item = list[index];
    explored[currentCategory].add(index);
    recordFruitVegetableProgress(currentCategory, index);

    itemVisual.textContent = "";
    const photo = document.createElement("img");
    photo.src = `/static/images/${currentCategory}/${item.name.toLowerCase().replaceAll(" ", "-")}.png`;
    photo.alt = item.name;
    photo.className = "animal-photo";
    photo.onerror = () => { itemVisual.textContent = item.emoji; };
    itemVisual.appendChild(photo);

    itemVisual.setAttribute("aria-label", item.name);
    itemName.textContent = item.name;
    itemDescription.textContent = item.description;
    itemCount.textContent = `${index + 1} of ${list.length}`;

    itemGrid.querySelectorAll(".animal-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
    });

    updateProgress();
    speakItem(item);
}

function renderGrid() {
    itemGrid.innerHTML = "";
    items[currentCategory].forEach((item, index) => {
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
    window.speechSynthesis?.cancel();
    speechSequence++;
    currentCategory = category;
    currentIndex = -1;

    fruitsTab.classList.toggle("active", category === "fruits");
    vegetablesTab.classList.toggle("active", category === "vegetables");
    fruitsTab.setAttribute("aria-pressed", String(category === "fruits"));
    vegetablesTab.setAttribute("aria-pressed", String(category === "vegetables"));

    selectorTitle.textContent = category === "fruits" ? "Choose a fruit" : "Choose a vegetable";
    itemVisual.textContent = "";
    itemName.textContent = "";
    itemDescription.textContent = "";
    itemCount.textContent = `Choose a ${category === "fruits" ? "fruit" : "vegetable"} to begin`;
    progressFill.style.width = "0%";
    previousButton.disabled = true;
    nextButton.disabled = true;
    renderGrid();
    updateProgress();
}

fruitsTab.addEventListener("click", () => switchCategory("fruits"));
vegetablesTab.addEventListener("click", () => switchCategory("vegetables"));
previousButton.addEventListener("click", () => showItem(currentIndex - 1));
nextButton.addEventListener("click", () => showItem(currentIndex + 1));

renderGrid();
updateProgress();
setVoiceLock(false);
