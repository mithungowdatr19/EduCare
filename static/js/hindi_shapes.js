const shapes = [
    {name:"वृत्त", className:"shape-circle", description:"वृत्त गोल होता है। इसके कोई कोने नहीं होते।"},
    {name:"वर्ग", className:"shape-square", description:"वर्ग की चारों भुजाएँ बराबर होती हैं।"},
    {name:"त्रिभुज", className:"shape-triangle", description:"त्रिभुज की तीन भुजाएँ होती हैं।"},
    {name:"आयत", className:"shape-rectangle", description:"आयत की चार भुजाएँ होती हैं।"},
    {name:"अंडाकार", className:"shape-oval", description:"अंडाकार खिंचे हुए वृत्त जैसा दिखता है।"},
    {name:"तारा", className:"shape-star", description:"तारे के पाँच नुकीले सिरे होते हैं।"},
    {name:"हीरे का आकार", className:"shape-diamond", description:"यह तिरछे रखे वर्ग जैसा दिखता है।"},
    {name:"दिल", className:"shape-heart", description:"दिल प्यार का प्रतीक है।"},
    {name:"पंचभुज", className:"shape-pentagon", description:"पंचभुज की पाँच भुजाएँ होती हैं।"},
    {name:"षट्भुज", className:"shape-hexagon", description:"षट्भुज की छह भुजाएँ होती हैं।"},
    {name:"अष्टभुज", className:"shape-octagon", description:"अष्टभुज की आठ भुजाएँ होती हैं।"},
    {name:"समलंब चतुर्भुज", className:"shape-trapezoid", description:"इसकी चार भुजाएँ होती हैं।"},
    {name:"समांतर चतुर्भुज", className:"shape-parallelogram", description:"इसकी आमने-सामने की भुजाएँ समानांतर होती हैं।"},
    {name:"समचतुर्भुज", className:"shape-rhombus", description:"समचतुर्भुज की चारों भुजाएँ बराबर होती हैं।"},
    {name:"अर्धचंद्र", className:"shape-crescent", description:"अर्धचंद्र का आकार मुड़े हुए चाँद जैसा होता है।"},
    {name:"अर्धवृत्त", className:"shape-semicircle", description:"अर्धवृत्त, वृत्त का आधा भाग होता है।"},
    {name:"क्रॉस", className:"shape-cross", description:"इसमें दो रेखाएँ एक-दूसरे को काटती हैं।"},
    {name:"तीर", className:"shape-arrow", description:"तीर एक दिशा दिखाता है।"},
    {name:"शंकु", className:"shape-cone", description:"शंकु का आधार गोल होता है और ऊपर एक नुकीला सिरा होता है।"},
    {name:"घन", className:"shape-cube", description:"घन की छह वर्गाकार सतहें होती हैं।"}
];

let currentShape = null;
let isSpeaking = false;

const shapeGrid = document.getElementById("shapeGrid");
const shapeDisplay = document.getElementById("shapeDisplay");
const shapeName = document.getElementById("shapeName");
const shapeDescription = document.getElementById("shapeDescription");
const shapeCount = document.getElementById("shapeCount");
const previousShape = document.getElementById("previousShape");
const nextShape = document.getElementById("nextShape");
const shapeProgress = document.getElementById("shapeProgress");
const shapeProgressFill = document.getElementById("shapeProgressFill");

function setShapeLocked(locked) {
    isSpeaking = locked;

    document.querySelectorAll(".shape-choice").forEach(button => {
        button.disabled = locked;
    });

    previousShape.disabled = locked || currentShape === null || currentShape === 0;
    nextShape.disabled = locked || currentShape === null || currentShape === shapes.length - 1;
}

function showShape(index) {
    if (index < 0 || index >= shapes.length || isSpeaking) return;

    currentShape = index;
    const shape = shapes[index];

    shapeDisplay.className = "";
    shapeDisplay.classList.add(shape.className);
    shapeDisplay.setAttribute("aria-label", shape.name);

    shapeName.textContent = shape.name;
    shapeDescription.textContent = shape.description;
    shapeCount.textContent = `आकार ${index + 1} / ${shapes.length}`;

    const progress = ((index + 1) / shapes.length) * 100;
    shapeProgressFill.style.width = `${progress}%`;
    shapeProgress.setAttribute("aria-valuenow", index + 1);

    document.querySelectorAll(".shape-choice").forEach((button, buttonIndex) => {
        const selected = buttonIndex === index;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    setShapeLocked(false);
    speakShape(index);
}

function speakShape(index) {
    if (!("speechSynthesis" in window)) {
        console.warn("इस ब्राउज़र में आवाज़ की सुविधा उपलब्ध नहीं है।");
        return;
    }

    window.speechSynthesis.cancel();

    const shape = shapes[index];
    const nameUtterance = new SpeechSynthesisUtterance(shape.name);

    nameUtterance.lang = "hi-IN";
    nameUtterance.rate = 0.95;
    nameUtterance.pitch = 1;

    const descriptionUtterance = new SpeechSynthesisUtterance(shape.description);

    descriptionUtterance.lang = "hi-IN";
    descriptionUtterance.rate = 0.85;
    descriptionUtterance.pitch = 1;

    setShapeLocked(true);

    nameUtterance.onend = () => {
        if (currentShape !== index) return;
        window.speechSynthesis.speak(descriptionUtterance);
    };

    nameUtterance.onerror = () => {
        setShapeLocked(false);
    };

    descriptionUtterance.onend = () => {
        setShapeLocked(false);
    };

    descriptionUtterance.onerror = () => {
        setShapeLocked(false);
    };

    window.speechSynthesis.speak(nameUtterance);
}

shapes.forEach((shape, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "shape-choice";
    button.textContent = shape.name;
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
        showShape(index);
    });

    shapeGrid.appendChild(button);
});

previousShape.addEventListener("click", () => {
    if (currentShape !== null && currentShape > 0) {
        showShape(currentShape - 1);
    }
});

nextShape.addEventListener("click", () => {
    if (currentShape !== null && currentShape < shapes.length - 1) {
        showShape(currentShape + 1);
    }
});

shapeName.textContent = "कोई आकार चुनें";
shapeDescription.textContent = "सीखना शुरू करने के लिए नीचे कोई भी आकार चुनें।";
shapeCount.textContent = "कोई आकार नहीं चुना गया";
shapeDisplay.setAttribute("aria-label", "कोई आकार नहीं चुना गया");
shapeProgressFill.style.width = "0%";

setShapeLocked(false);
