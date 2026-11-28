const colors = [
    {name:"लाल", english:"Red", hex:"#E53935", description:"लाल सेब का रंग होता है।"},
    {name:"नीला", english:"Blue", hex:"#2878D0", description:"नीला आसमान का रंग होता है।"},
    {name:"हरा", english:"Green", hex:"#2E9D50", description:"हरा पत्तियों का रंग होता है।"},
    {name:"पीला", english:"Yellow", hex:"#F5C928", description:"पीला सूरजमुखी का रंग होता है।"},
    {name:"नारंगी", english:"Orange", hex:"#F28C28", description:"नारंगी संतरे के फल का रंग होता है।"},
    {name:"बैंगनी", english:"Purple", hex:"#8846B8", description:"बैंगनी कुछ फूलों का रंग होता है।"},
    {name:"गुलाबी", english:"Pink", hex:"#E978A8", description:"गुलाबी एक हल्का और चमकीला रंग है।"},
    {name:"काला", english:"Black", hex:"#222222", description:"काला एक गहरा रंग है।"},
    {name:"सफेद", english:"White", hex:"#FFFFFF", description:"सफेद बादलों का रंग होता है।"},
    {name:"भूरा", english:"Brown", hex:"#865333", description:"भूरा पेड़ों के तनों का रंग होता है।"},
    {name:"स्लेटी", english:"Gray", hex:"#808080", description:"स्लेटी कई पत्थरों का रंग होता है।"},
    {name:"सियान", english:"Cyan", hex:"#00BCD4", description:"सियान एक चमकीला नीला-हरा रंग है।"},
    {name:"मैजेंटा", english:"Magenta", hex:"#E0008A", description:"मैजेंटा एक चमकीला गुलाबी-बैंगनी रंग है।"},
    {name:"गहरा नीला", english:"Navy Blue", hex:"#142B5F", description:"गहरा नीला, नीले रंग का गहरा रूप है।"},
    {name:"लाइम", english:"Lime", hex:"#84CC16", description:"लाइम एक चमकीला पीला-हरा रंग है।"},
    {name:"टील", english:"Teal", hex:"#008C8C", description:"टील नीले और हरे रंग का मिश्रण है।"},
    {name:"सुनहरा", english:"Gold", hex:"#D4A017", description:"सुनहरा चमकीला पीला रंग होता है।"},
    {name:"मैरून", english:"Maroon", hex:"#800000", description:"मैरून गहरा लाल रंग होता है।"},
    {name:"बेज", english:"Beige", hex:"#D8C3A5", description:"बेज हल्का रेतीला रंग होता है।"},
    {name:"चाँदी जैसा", english:"Silver", hex:"#C0C0C0", description:"चाँदी जैसा चमकीला स्लेटी रंग होता है।"}
];

let currentColor = 0;

const colorDisplay = document.getElementById("colorDisplay");
const colorName = document.getElementById("colorName");
const colorDescription = document.getElementById("colorDescription");
const colorCount = document.getElementById("colorCount");
const colorGrid = document.getElementById("colorGrid");
const progressFill = document.getElementById("colorProgressFill");
const progress = document.getElementById("colorProgress");

progress.setAttribute("aria-valuemax", colors.length);

const previous = document.getElementById("previousColor");
const next = document.getElementById("nextColor");

let voicePlaying = false;

function toHindiDigits(number) {
    return String(number).replace(/[0-9]/g, digit => "०१२३४५६७८९"[digit]);
}

function setSelectionLocked(locked) {
    voicePlaying = locked;

    document.querySelectorAll(".color-choice").forEach(button => {
        button.disabled = locked;
    });

    previous.disabled = locked || currentColor === 0;
    next.disabled = locked || currentColor === colors.length - 1;

    previous.setAttribute("aria-disabled", String(previous.disabled));
    next.setAttribute("aria-disabled", String(next.disabled));
}

function showColor(index) {
    if (voicePlaying || index < 0 || index >= colors.length) return;

    currentColor = index;
    const color = colors[index];

    colorDisplay.style.backgroundColor = color.hex;
    colorDisplay.style.border = color.english === "White"
        ? "2px solid #b9c3d3" : "none";

    colorDisplay.setAttribute("aria-label", color.name);
    colorName.textContent = color.name;
    colorDescription.textContent = color.description;

    colorCount.textContent =
        `रंग ${toHindiDigits(index + 1)} / ${toHindiDigits(colors.length)}`;

    progressFill.style.width =
        `${((index + 1) / colors.length) * 100}%`;

    progress.setAttribute("aria-valuenow", index + 1);

    document.querySelectorAll(".color-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
        button.classList.toggle("selected", i === index);
    });

    setSelectionLocked(true);
    speakColor(index);
}

function speakColor(index) {
    if (!("speechSynthesis" in window)) {
        setSelectionLocked(false);
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        `${colors[index].name}। ${colors[index].description}`
    );

    speech.lang = "hi-IN";
    speech.rate = 0.8;

    speech.onend = () => {
        setSelectionLocked(false);
    };

    speech.onerror = () => {
        setSelectionLocked(false);
    };

    window.speechSynthesis.speak(speech);
}

colors.forEach((color, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "color-choice";
    button.textContent = color.name;
    button.title = `${color.name} (${color.english})`;
    button.style.backgroundColor = color.hex;

    button.style.color = [
        "Yellow", "White", "Beige", "Lime",
        "Gold", "Gray", "Cyan", "Silver"
    ].includes(color.english) ? "#222222" : "#FFFFFF";

    button.style.border = color.english === "White"
        ? "2px solid #b9c3d3" : "none";

    button.setAttribute("aria-label", color.name);
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => showColor(index));
    colorGrid.appendChild(button);
});

previous.addEventListener("click", () => {
    if (currentColor > 0) showColor(currentColor - 1);
});

next.addEventListener("click", () => {
    if (currentColor < colors.length - 1) showColor(currentColor + 1);
});

colorDisplay.style.backgroundColor = "transparent";
colorDisplay.style.border = "2px dashed #b9c3d3";

colorName.textContent = "रंग चुनें";
colorDescription.textContent =
    "सीखना शुरू करने के लिए नीचे कोई भी रंग चुनें।";

colorCount.textContent = "कोई रंग नहीं चुना";

progressFill.style.width = "0%";
progress.setAttribute("aria-valuenow", 0);

previous.disabled = true;
next.disabled = true;
