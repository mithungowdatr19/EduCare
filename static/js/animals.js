const learningData = {
    animals: [
        { name: "Lion", emoji: "🦁", description: "The lion is called the king of the jungle. It has a big mane and a loud roar." },
        { name: "Elephant", emoji: "🐘", description: "The elephant is a very large animal. It has a long trunk and big ears." },
        { name: "Tiger", emoji: "🐅", description: "The tiger is a wild animal with orange fur and black stripes." },
        { name: "Giraffe", emoji: "🦒", description: "The giraffe has a very long neck and eats leaves from tall trees." },
        { name: "Monkey", emoji: "🐒", description: "The monkey climbs trees and loves eating fruits like bananas." },
        { name: "Dog", emoji: "🐕", description: "The dog is a friendly animal. It can guard our homes and is a loyal pet." },
        { name: "Cat", emoji: "🐈", description: "The cat is a small pet animal. It likes to play and drink milk." },
        { name: "Cow", emoji: "🐄", description: "The cow is a farm animal. It gives us milk." },
        { name: "Horse", emoji: "🐎", description: "The horse is a strong animal that can run very fast." },
        { name: "Rabbit", emoji: "🐇", description: "The rabbit has long ears and loves eating carrots." },
        { name: "Bear", emoji: "🐻", description: "The bear is a large wild animal with thick fur." },
        { name: "Deer", emoji: "🦌", description: "The deer is a gentle animal. Some deer have beautiful antlers." },
        { name: "Fox", emoji: "🦊", description: "The fox has a bushy tail and is known for being clever." },
        { name: "Sheep", emoji: "🐑", description: "The sheep has soft wool that can be used to make clothes." },
        { name: "Goat", emoji: "🐐", description: "The goat is a farm animal that likes eating leaves and grass." },
        { name: "Pig", emoji: "🐖", description: "The pig is a farm animal with a round body and a curly tail." },
        { name: "Zebra", emoji: "🦓", description: "The zebra looks like a horse and has black and white stripes." },
        { name: "Kangaroo", emoji: "🦘", description: "The kangaroo can jump far and carries its baby in a pouch." },
        { name: "Panda", emoji: "🐼", description: "The panda is a black and white bear that loves eating bamboo." },
        { name: "Camel", emoji: "🐪", description: "The camel lives in deserts and can travel for a long time without water." }
    ],
    birds: [
        { name: "Parrot", emoji: "🦜", description: "The parrot is a colourful bird. Some parrots can imitate human sounds." },
        { name: "Peacock", emoji: "🦚", description: "The peacock is famous for its beautiful and colourful tail feathers." },
        { name: "Eagle", emoji: "🦅", description: "The eagle is a powerful bird with sharp eyes and strong wings." },
        { name: "Owl", emoji: "🦉", description: "The owl has large eyes and is often active at night." },
        { name: "Duck", emoji: "🦆", description: "The duck is a water bird. It has webbed feet and a flat beak." },
        { name: "Chicken", emoji: "🐔", description: "The chicken is a farm bird. It lays eggs." },
        { name: "Rooster", emoji: "🐓", description: "The rooster is a male chicken. It makes a loud crowing sound." },
        { name: "Swan", emoji: "🦢", description: "The swan is a graceful water bird with a long neck." },
        { name: "Penguin", emoji: "🐧", description: "The penguin is a bird that cannot fly but is an excellent swimmer." },
        { name: "Flamingo", emoji: "🦩", description: "The flamingo is a tall pink bird with long legs." },
        { name: "Pigeon", emoji: "🕊️", description: "The pigeon is a common bird that can find its way home." },
        { name: "Sparrow", emoji: "🐦", description: "The sparrow is a small bird that often lives near people." },
        { name: "Crow", emoji: "🐦‍⬛", description: "The crow is a clever black bird that makes a cawing sound." },
        { name: "Kingfisher", emoji: "🐦", description: "The kingfisher is a colourful bird that catches fish." },
        { name: "Woodpecker", emoji: "🪶", description: "The woodpecker taps tree trunks with its strong beak." },
        { name: "Turkey", emoji: "🦃", description: "The turkey is a large bird with a fan-shaped tail." },
        { name: "Hummingbird", emoji: "🐦", description: "The hummingbird is a tiny bird that can hover near flowers." },
        { name: "Ostrich", emoji: "🪶", description: "The ostrich is a very large bird that cannot fly but can run fast." },
        { name: "Crane", emoji: "🪶", description: "The crane is a tall bird with long legs and a long neck." },
        { name: "Toucan", emoji: "🐦", description: "The toucan is a tropical bird known for its large colourful beak." }
    ]
};

let currentCategory = "animals";
let currentIndex = -1;
let voicePlaying = false;
let speechSequence = 0;

const explored = { animals: new Set(), birds: new Set() };

async function recordAnimalBirdProgress(category, index) {
    const itemIndex = category === "birds" ? index + 20 : index;

    try {
        const response = await fetch("/api/lesson-progress/item", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({
                language: "english",
                category: "animals_birds",
                item_key: String(itemIndex)
            })
        });

        if (!response.ok) {
            console.error("Could not save animal/bird progress:", response.status);
        }
    } catch (error) {
        console.error("Animal/bird progress network error:", error);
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
const animalsTab = document.getElementById("animalsTab");
const birdsTab = document.getElementById("birdsTab");
const selectorTitle = document.getElementById("selectorTitle");

function setVoiceLock(locked) {
    voicePlaying = locked;
    itemGrid.querySelectorAll(".animal-choice").forEach(button => {
        button.disabled = locked;
    });
    previousButton.disabled = locked || currentIndex <= 0;
    nextButton.disabled = locked || currentIndex >= learningData[currentCategory].length - 1;
    animalsTab.disabled = locked;
    birdsTab.disabled = locked;
}

function updateProgress() {
    const total = learningData[currentCategory].length;
    const count = explored[currentCategory].size;
    progressFill.style.width = `${(count / total) * 100}%`;
    progressLabel.textContent = `${count} of ${total} explored`;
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
    nameSpeech.pitch = 1;

    const descriptionSpeech = new SpeechSynthesisUtterance(item.description);
    descriptionSpeech.lang = "en-IN";
    descriptionSpeech.rate = 0.85;
    descriptionSpeech.pitch = 1;

    descriptionSpeech.onend = () => {
        if (sequence === speechSequence) setVoiceLock(false);
    };

    descriptionSpeech.onerror = () => {
        if (sequence === speechSequence) setVoiceLock(false);
    };

    nameSpeech.onerror = () => {
        if (sequence === speechSequence) setVoiceLock(false);
    };

    nameSpeech.onend = () => {
        if (sequence === speechSequence) {
            window.speechSynthesis.speak(descriptionSpeech);
        }
    };

    window.speechSynthesis.speak(nameSpeech);
}

function showItem(index) {
    const items = learningData[currentCategory];
    if (index < 0 || index >= items.length || voicePlaying) return;

    currentIndex = index;
    const item = items[index];
    explored[currentCategory].add(index);
    recordAnimalBirdProgress(currentCategory, index);

    itemVisual.textContent = "";
    const photo = document.createElement("img");
    photo.src = `/static/images/animals/${item.name.toLowerCase()}.png`;
    photo.alt = item.name;
    photo.className = "animal-photo";
    photo.onerror = () => {
        itemVisual.textContent = item.emoji;
    };
    itemVisual.appendChild(photo);
    itemVisual.setAttribute("aria-label", item.name);
    itemName.textContent = item.name;
    itemDescription.textContent = item.description;
    itemCount.textContent = `${index + 1} of ${items.length}`;

    itemGrid.querySelectorAll(".animal-choice").forEach((button, buttonIndex) => {
        button.setAttribute("aria-pressed", String(buttonIndex === index));
    });

    updateProgress();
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

    window.speechSynthesis?.cancel();
    speechSequence++;
    currentCategory = category;
    currentIndex = -1;

    animalsTab.classList.toggle("active", category === "animals");
    birdsTab.classList.toggle("active", category === "birds");
    animalsTab.setAttribute("aria-pressed", String(category === "animals"));
    birdsTab.setAttribute("aria-pressed", String(category === "birds"));

    selectorTitle.textContent = category === "animals" ? "Choose an animal" : "Choose a bird";
    itemCount.textContent = category === "animals" ? "20 animals to discover" : "20 birds to discover";
    itemVisual.textContent = category === "animals" ? "🐾" : "🪶";
    itemVisual.setAttribute("aria-label", category === "animals" ? "Animals" : "Birds");
    itemName.textContent = category === "animals" ? "Explore Animals!" : "Explore Birds!";
    itemDescription.textContent = category === "animals"
        ? "Choose an animal below to learn its name and interesting facts."
        : "Choose a bird below to learn its name and interesting facts.";

    renderGrid();
    updateProgress();
    setVoiceLock(false);
}

animalsTab.addEventListener("click", () => switchCategory("animals"));
birdsTab.addEventListener("click", () => switchCategory("birds"));
previousButton.addEventListener("click", () => showItem(currentIndex - 1));
nextButton.addEventListener("click", () => showItem(currentIndex + 1));

window.addEventListener("beforeunload", () => {
    window.speechSynthesis?.cancel();
});

renderGrid();
updateProgress();
previousButton.disabled = true;
nextButton.disabled = true;
