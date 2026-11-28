const learningData = {
    animals: [
        { name: "शेर", image: "lion", emoji: "🦁", description: "शेर को जंगल का राजा कहा जाता है। इसकी बड़ी अयाल होती है और यह जोर से दहाड़ता है।" },
        { name: "हाथी", image: "elephant", emoji: "🐘", description: "हाथी एक बहुत बड़ा जानवर है। इसकी लंबी सूँड़ और बड़े कान होते हैं।" },
        { name: "बाघ", image: "tiger", emoji: "🐅", description: "बाघ एक जंगली जानवर है। इसके शरीर पर काली धारियाँ होती हैं।" },
        { name: "जिराफ़", image: "giraffe", emoji: "🦒", description: "जिराफ़ की गर्दन बहुत लंबी होती है। यह ऊँचे पेड़ों की पत्तियाँ खाता है।" },
        { name: "बंदर", image: "monkey", emoji: "🐒", description: "बंदर पेड़ों पर चढ़ता है और केले जैसे फल खाना पसंद करता है।" },
        { name: "कुत्ता", image: "dog", emoji: "🐕", description: "कुत्ता एक पालतू जानवर है। यह हमारे घर की रखवाली करता है।" },
        { name: "बिल्ली", image: "cat", emoji: "🐈", description: "बिल्ली एक छोटा पालतू जानवर है। इसे खेलना और दूध पीना पसंद है।" },
        { name: "गाय", image: "cow", emoji: "🐄", description: "गाय एक पालतू जानवर है। गाय हमें दूध देती है।" },
        { name: "घोड़ा", image: "horse", emoji: "🐎", description: "घोड़ा एक ताकतवर जानवर है। यह बहुत तेज दौड़ सकता है।" },
        { name: "खरगोश", image: "rabbit", emoji: "🐇", description: "खरगोश के लंबे कान होते हैं। इसे गाजर खाना पसंद है।" },
        { name: "भालू", image: "bear", emoji: "🐻", description: "भालू एक बड़ा जंगली जानवर है। इसके शरीर पर घने बाल होते हैं।" },
        { name: "हिरण", image: "deer", emoji: "🦌", description: "हिरण एक सुंदर और शांत जानवर है। कुछ हिरणों के सिर पर सींग होते हैं।" },
        { name: "लोमड़ी", image: "fox", emoji: "🦊", description: "लोमड़ी की पूँछ घनी होती है। इसे एक चतुर जानवर माना जाता है।" },
        { name: "भेड़", image: "sheep", emoji: "🐑", description: "भेड़ के शरीर पर मुलायम ऊन होती है। ऊन से कपड़े बनाए जाते हैं।" },
        { name: "बकरी", image: "goat", emoji: "🐐", description: "बकरी एक पालतू जानवर है। इसे पत्तियाँ और घास खाना पसंद है।" },
        { name: "सूअर", image: "pig", emoji: "🐖", description: "सूअर एक पालतू जानवर है। इसका शरीर गोल और पूँछ घुमावदार होती है।" },
        { name: "ज़ेब्रा", image: "zebra", emoji: "🦓", description: "ज़ेब्रा घोड़े जैसा दिखता है। इसके शरीर पर काली और सफेद धारियाँ होती हैं।" },
        { name: "कंगारू", image: "kangaroo", emoji: "🦘", description: "कंगारू लंबी छलाँग लगा सकता है। यह अपने बच्चे को पेट की थैली में रखता है।" },
        { name: "पांडा", image: "panda", emoji: "🐼", description: "पांडा काले और सफेद रंग का भालू है। इसे बाँस खाना पसंद है।" },
        { name: "ऊँट", image: "camel", emoji: "🐪", description: "ऊँट रेगिस्तान में रहता है। यह कई दिनों तक पानी के बिना रह सकता है।" }
    ],
    birds: [
        { name: "तोता", image: "parrot", emoji: "🦜", description: "तोता एक रंग-बिरंगा पक्षी है। कुछ तोते इंसानों की आवाज़ की नकल कर सकते हैं।" },
        { name: "मोर", image: "peacock", emoji: "🦚", description: "मोर अपने सुंदर और रंग-बिरंगे पंखों के लिए प्रसिद्ध है।" },
        { name: "चील", image: "eagle", emoji: "🦅", description: "चील एक शक्तिशाली पक्षी है। इसकी आँखें तेज़ और पंख मज़बूत होते हैं।" },
        { name: "उल्लू", image: "owl", emoji: "🦉", description: "उल्लू की आँखें बड़ी होती हैं। यह अक्सर रात में जागता है।" },
        { name: "बत्तख", image: "duck", emoji: "🦆", description: "बत्तख पानी में रहने वाला पक्षी है। इसके पैर जालीदार होते हैं।" },
        { name: "मुर्गी", image: "chicken", emoji: "🐔", description: "मुर्गी एक पालतू पक्षी है। यह अंडे देती है।" },
        { name: "मुर्गा", image: "rooster", emoji: "🐓", description: "मुर्गा नर मुर्गी होता है। यह सुबह बाँग देता है।" },
        { name: "हंस", image: "swan", emoji: "🦢", description: "हंस एक सुंदर जल पक्षी है। इसकी गर्दन लंबी होती है।" },
        { name: "पेंगुइन", image: "penguin", emoji: "🐧", description: "पेंगुइन उड़ नहीं सकता, लेकिन यह बहुत अच्छा तैरता है।" },
        { name: "राजहंस", image: "flamingo", emoji: "🦩", description: "राजहंस लंबे पैरों वाला गुलाबी रंग का पक्षी है।" },
        { name: "कबूतर", image: "pigeon", emoji: "🕊️", description: "कबूतर एक आम पक्षी है। यह अपने घर का रास्ता पहचान सकता है।" },
        { name: "गौरैया", image: "sparrow", emoji: "🐦", description: "गौरैया एक छोटा पक्षी है। यह अक्सर लोगों के घरों के पास रहती है।" },
        { name: "कौआ", image: "crow", emoji: "🐦‍⬛", description: "कौआ एक काले रंग का चतुर पक्षी है। यह काँव-काँव करता है।" },
        { name: "रामचिरैया", image: "kingfisher", emoji: "🐦", description: "रामचिरैया एक रंगीन पक्षी है। यह मछलियाँ पकड़ता है।" },
        { name: "कठफोड़वा", image: "woodpecker", emoji: "🪶", description: "कठफोड़वा अपनी मज़बूत चोंच से पेड़ के तने पर ठक-ठक करता है।" },
        { name: "टर्की", image: "turkey", emoji: "🦃", description: "टर्की एक बड़ा पक्षी है। इसकी पूँछ पंखे जैसी होती है।" },
        { name: "हमिंगबर्ड", image: "hummingbird", emoji: "🐦", description: "हमिंगबर्ड बहुत छोटा पक्षी है। यह फूलों के पास हवा में एक जगह रुक सकता है।" },
        { name: "शुतुरमुर्ग", image: "ostrich", emoji: "🪶", description: "शुतुरमुर्ग बहुत बड़ा पक्षी है। यह उड़ नहीं सकता, लेकिन तेज़ दौड़ता है।" },
        { name: "सारस", image: "crane", emoji: "🪶", description: "सारस एक लंबा पक्षी है। इसके पैर और गर्दन लंबे होते हैं।" },
        { name: "टूकन", image: "toucan", emoji: "🐦", description: "टूकन एक सुंदर उष्णकटिबंधीय पक्षी है। इसकी चोंच बड़ी और रंगीन होती है।" }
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
    nextButton.disabled =
        locked || currentIndex >= learningData[currentCategory].length - 1;

    animalsTab.disabled = locked;
    birdsTab.disabled = locked;
}

function updateProgress() {
    const total = learningData[currentCategory].length;
    const count = explored[currentCategory].size;

    progressFill.style.width = `${(count / total) * 100}%`;
    progressLabel.textContent = `${total} में से ${count} सीखे`;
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
    nameSpeech.lang = "hi-IN";
    nameSpeech.rate = 0.85;
    nameSpeech.pitch = 1;

    const descriptionSpeech =
        new SpeechSynthesisUtterance(item.description);

    descriptionSpeech.lang = "hi-IN";
    descriptionSpeech.rate = 0.8;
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

    itemVisual.textContent = "";

    const photo = document.createElement("img");
    photo.src = `/static/images/animals/${item.image}.png`;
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

    selectorTitle.textContent =
        category === "animals" ? "जानवर चुनें" : "पक्षी चुनें";

    itemCount.textContent =
        category === "animals" ? "20 जानवर देखें" : "20 पक्षी देखें";

    itemVisual.textContent = category === "animals" ? "🐾" : "🪶";

    itemName.textContent =
        category === "animals" ? "जानवरों को जानें!" : "पक्षियों को जानें!";

    itemDescription.textContent =
        category === "animals"
            ? "नीचे दिए गए जानवर को चुनकर उसके बारे में जानें।"
            : "नीचे दिए गए पक्षी को चुनकर उसके बारे में जानें।";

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
