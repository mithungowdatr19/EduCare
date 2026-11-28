const learningData = {
    fruits: [
        {name:"सेब",image:"apple",emoji:"🍎",description:"सेब एक कुरकुरा फल है। यह लाल, हरा या पीला हो सकता है।"},
        {name:"केला",image:"banana",emoji:"🍌",description:"केला एक मुलायम और मीठा पीला फल है।"},
        {name:"आम",image:"mango",emoji:"🥭",description:"आम एक मीठा फल है। इसे फलों का राजा कहते हैं।"},
        {name:"संतरा",image:"orange",emoji:"🍊",description:"संतरा एक रसीला फल है। इसमें विटामिन सी होता है।"},
        {name:"अंगूर",image:"grapes",emoji:"🍇",description:"अंगूर छोटे और रसीले फल होते हैं। ये गुच्छों में उगते हैं।"},
        {name:"तरबूज",image:"watermelon",emoji:"🍉",description:"तरबूज एक बड़ा फल है। इसके अंदर लाल और रसीला गूदा होता है।"},
        {name:"अनानास",image:"pineapple",emoji:"🍍",description:"अनानास एक मीठा फल है। इसके ऊपर सख्त छिलका होता है।"},
        {name:"स्ट्रॉबेरी",image:"strawberry",emoji:"🍓",description:"स्ट्रॉबेरी एक छोटा लाल फल है। इसके ऊपर छोटे बीज होते हैं।"},
        {name:"पपीता",image:"papaya",emoji:"🧡",description:"पपीता एक मुलायम और मीठा फल है। इसके अंदर काले बीज होते हैं।"},
        {name:"अमरूद",image:"guava",emoji:"🍐",description:"अमरूद एक खुशबूदार फल है। इसका गूदा सफेद या गुलाबी हो सकता है।"},
        {name:"अनार",image:"pomegranate",emoji:"🍎",description:"अनार के अंदर बहुत सारे लाल और रसीले दाने होते हैं।"},
        {name:"नाशपाती",image:"pear",emoji:"🍐",description:"नाशपाती एक मीठा और रसीला फल है।"},
        {name:"आड़ू",image:"peach",emoji:"🍑",description:"आड़ू एक मुलायम फल है। इसके छिलके पर हल्के रोएँ होते हैं।"},
        {name:"चेरी",image:"cherry",emoji:"🍒",description:"चेरी छोटे गोल फल होते हैं। इनका स्वाद मीठा या खट्टा होता है।"},
        {name:"कीवी",image:"kiwi",emoji:"🥝",description:"कीवी एक छोटा फल है। इसका छिलका भूरा और अंदर का भाग हरा होता है।"},
        {name:"नींबू",image:"lemon",emoji:"🍋",description:"नींबू पीले रंग का खट्टा फल है।"},
        {name:"नारियल",image:"coconut",emoji:"🥥",description:"नारियल का छिलका सख्त होता है। इसके अंदर मीठा पानी होता है।"},
        {name:"ड्रैगन फ्रूट",image:"dragon-fruit",emoji:"🐉",description:"ड्रैगन फ्रूट का छिलका गुलाबी होता है। इसके अंदर छोटे बीज होते हैं।"},
        {name:"कटहल",image:"jackfruit",emoji:"🍈",description:"कटहल एक बड़ा फल है। इसके अंदर मीठे पीले टुकड़े होते हैं।"},
        {name:"खरबूजा",image:"muskmelon",emoji:"🍈",description:"खरबूजा एक मीठा और रसीला फल है।"}
    ],
    vegetables: [
        {name:"गाजर",image:"carrot",emoji:"🥕",description:"गाजर नारंगी रंग की कुरकुरी सब्जी है। यह जमीन के अंदर उगती है।"},
        {name:"आलू",image:"potato",emoji:"🥔",description:"आलू जमीन के अंदर उगने वाली सब्जी है। इससे कई स्वादिष्ट व्यंजन बनते हैं।"},
        {name:"टमाटर",image:"tomato",emoji:"🍅",description:"टमाटर एक रसीली लाल सब्जी है। इसका उपयोग कई पकवानों में होता है।"},
        {name:"प्याज़",image:"onion",emoji:"🧅",description:"प्याज़ की कई परतें होती हैं। यह खाने का स्वाद बढ़ाता है।"},
        {name:"पत्तागोभी",image:"cabbage",emoji:"🥬",description:"पत्तागोभी हरे पत्तों वाली सब्जी है। इसके पत्ते एक-दूसरे से जुड़े होते हैं।"},
        {name:"फूलगोभी",image:"cauliflower",emoji:"🥦",description:"फूलगोभी का ऊपरी भाग सफेद होता है। यह छोटे-छोटे फूलों जैसा दिखता है।"},
        {name:"बैंगन",image:"brinjal",emoji:"🍆",description:"बैंगन एक सब्जी है। इसका रंग अक्सर बैंगनी होता है।"},
        {name:"पालक",image:"spinach",emoji:"🥬",description:"पालक हरी पत्तेदार सब्जी है। यह हमारे शरीर के लिए अच्छी होती है।"},
        {name:"खीरा",image:"cucumber",emoji:"🥒",description:"खीरा हरे रंग की रसीली सब्जी है। इसमें बहुत सारा पानी होता है।"},
        {name:"ब्रोकली",image:"broccoli",emoji:"🥦",description:"ब्रोकली हरी सब्जी है। इसका आकार छोटे पेड़ जैसा होता है।"},
        {name:"शिमला मिर्च",image:"capsicum",emoji:"🫑",description:"शिमला मिर्च कुरकुरी सब्जी है। यह कई रंगों में मिलती है।"},
        {name:"कद्दू",image:"pumpkin",emoji:"🎃",description:"कद्दू एक बड़ी सब्जी है। इसका गूदा नारंगी रंग का होता है।"},
        {name:"मूली",image:"radish",emoji:"🥕",description:"मूली जमीन के अंदर उगने वाली कुरकुरी सब्जी है।"},
        {name:"चुकंदर",image:"beetroot",emoji:"🫜",description:"चुकंदर गहरे लाल रंग की जड़ वाली सब्जी है।"},
        {name:"सेम",image:"beans",emoji:"🫘",description:"सेम की हरी फलियों के अंदर छोटे-छोटे बीज होते हैं।"},
        {name:"मटर",image:"peas",emoji:"🫛",description:"मटर छोटे हरे दाने होते हैं। ये फलियों के अंदर उगते हैं।"},
        {name:"मक्का",image:"corn",emoji:"🌽",description:"मक्का पीले दानों वाली सब्जी है। इसके दाने भुट्टे पर लगे होते हैं।"},
        {name:"लहसुन",image:"garlic",emoji:"🧄",description:"लहसुन में छोटी-छोटी कलियाँ होती हैं। यह खाने का स्वाद बढ़ाता है।"},
        {name:"अदरक",image:"ginger",emoji:"🫚",description:"अदरक एक जड़ है। इसका उपयोग खाने में स्वाद बढ़ाने के लिए होता है।"},
        {name:"शकरकंद",image:"sweet-potato",emoji:"🍠",description:"शकरकंद एक मीठी जड़ वाली सब्जी है। यह जमीन के अंदर उगती है।"}
    ]
};

let currentCategory = "fruits";
let currentIndex = -1;
let voicePlaying = false;
let speechSequence = 0;

const explored = {
    fruits: new Set(),
    vegetables: new Set()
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
const fruitsTab = document.getElementById("fruitsTab");
const vegetablesTab = document.getElementById("vegetablesTab");
const selectorTitle = document.getElementById("selectorTitle");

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

    const descriptionSpeech = new SpeechSynthesisUtterance(item.description);
    descriptionSpeech.lang = "hi-IN";
    descriptionSpeech.rate = 0.8;
    descriptionSpeech.pitch = 1;

    const unlock = () => {
        if (sequence === speechSequence) setVoiceLock(false);
    };

    nameSpeech.onend = () => {
        if (sequence === speechSequence) {
            window.speechSynthesis.speak(descriptionSpeech);
        }
    };
    nameSpeech.onerror = unlock;
    descriptionSpeech.onend = unlock;
    descriptionSpeech.onerror = unlock;

    window.speechSynthesis.speak(nameSpeech);
}

function showItem(index) {
    const list = learningData[currentCategory];

    if (voicePlaying || index < 0 || index >= list.length) return;

    currentIndex = index;
    const item = list[index];
    explored[currentCategory].add(index);

    itemVisual.textContent = "";

    const photo = document.createElement("img");
    photo.src = `/static/images/${currentCategory}/${item.image}.png`;
    photo.alt = item.name;
    photo.className = "animal-photo";
    photo.onerror = () => {
        itemVisual.textContent = item.emoji;
    };

    itemVisual.appendChild(photo);
    itemVisual.setAttribute("aria-label", item.name);
    itemName.textContent = item.name;
    itemDescription.textContent = item.description;
    itemCount.textContent = `${index + 1} / ${list.length}`;

    itemGrid.querySelectorAll(".animal-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
    });

    updateProgress();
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

    window.speechSynthesis?.cancel();
    speechSequence++;

    currentCategory = category;
    currentIndex = -1;

    fruitsTab.classList.toggle("active", category === "fruits");
    vegetablesTab.classList.toggle("active", category === "vegetables");

    fruitsTab.setAttribute("aria-pressed", String(category === "fruits"));
    vegetablesTab.setAttribute("aria-pressed", String(category === "vegetables"));

    selectorTitle.textContent =
        category === "fruits" ? "फल चुनें" : "सब्जियाँ चुनें";

    itemVisual.textContent = "";
    itemVisual.setAttribute("aria-label", "अभी कुछ नहीं चुना गया है");
    itemName.textContent = "";
    itemDescription.textContent = "";

    itemCount.textContent =
        category === "fruits"
            ? "शुरू करने के लिए एक फल चुनें"
            : "शुरू करने के लिए एक सब्जी चुनें";

    progressFill.style.width = "0%";
    previousButton.disabled = true;
    nextButton.disabled = true;

    renderGrid();
    updateProgress();
    setVoiceLock(false);
}

fruitsTab.addEventListener("click", () => switchCategory("fruits"));
vegetablesTab.addEventListener("click", () => switchCategory("vegetables"));

previousButton.addEventListener("click", () => showItem(currentIndex - 1));
nextButton.addEventListener("click", () => showItem(currentIndex + 1));

window.addEventListener("beforeunload", () => {
    window.speechSynthesis?.cancel();
});

renderGrid();
updateProgress();
setVoiceLock(false);
