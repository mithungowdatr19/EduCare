const shapes = [
    {name:"Circle", className:"shape-circle", description:"A circle is round. It has no corners."},
    {name:"Square", className:"shape-square", description:"A square has four equal sides."},
    {name:"Triangle", className:"shape-triangle", description:"A triangle has three sides."},
    {name:"Rectangle", className:"shape-rectangle", description:"A rectangle has four sides."},
    {name:"Oval", className:"shape-oval", description:"An oval is a stretched circle."},
    {name:"Star", className:"shape-star", description:"A star has five points."},
    {name:"Diamond", className:"shape-diamond", description:"A diamond looks like a tilted square."},
    {name:"Heart", className:"shape-heart", description:"A heart is a symbol of love."},
    {name:"Pentagon", className:"shape-pentagon", description:"A pentagon has five sides."},
    {name:"Hexagon", className:"shape-hexagon", description:"A hexagon has six sides."},
    {name:"Octagon", className:"shape-octagon", description:"An octagon has eight sides."},
    {name:"Trapezoid", className:"shape-trapezoid", description:"A trapezoid has four sides."},
    {name:"Parallelogram", className:"shape-parallelogram", description:"A parallelogram has two pairs of parallel sides."},
    {name:"Rhombus", className:"shape-rhombus", description:"A rhombus has four equal sides."},
    {name:"Crescent", className:"shape-crescent", description:"A crescent looks like a curved moon."},
    {name:"Semicircle", className:"shape-semicircle", description:"A semicircle is half of a circle."},
    {name:"Cross", className:"shape-cross", description:"A cross has two lines crossing."},
    {name:"Arrow", className:"shape-arrow", description:"An arrow points in a direction."},
    {name:"Cone", className:"shape-cone", description:"A cone has a circular base and one pointed top."},
    {name:"Cube", className:"shape-cube", description:"A cube is a solid shape with six square faces."}
];

let currentShape = null;

const shapeDisplay = document.getElementById("shapeDisplay");
const shapeName = document.getElementById("shapeName");
const shapeDescription = document.getElementById("shapeDescription");
const shapeCount = document.getElementById("shapeCount");
const shapeGrid = document.getElementById("shapeGrid");
const progressFill = document.getElementById("shapeProgressFill");
const progress = document.getElementById("shapeProgress");
const previous = document.getElementById("previousShape");
const next = document.getElementById("nextShape");


let shapeVoicePlaying = false;

async function recordShapeProgress(index) {
    try {
        const response = await fetch("/api/lesson-progress/item", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({
                language: "english",
                category: "shapes",
                item_key: String(index)
            })
        });

        if (!response.ok) {
            console.error("Could not save shape progress:", response.status);
        }
    } catch (error) {
        console.error("Shape progress network error:", error);
    }
}

function setShapeLocked(locked) {
    shapeVoicePlaying = locked;

    document.querySelectorAll(".shape-choice").forEach(button => {
        button.disabled = locked;
    });

    previous.disabled = locked || currentShape === null || currentShape === 0;
    next.disabled = locked || currentShape === null || currentShape === shapes.length - 1;
}

function speakShape(index) {
    if (!("speechSynthesis" in window)) {
        setShapeLocked(false);
        return;
    }

    const shape = shapes[index];

    const nameSpeech = new SpeechSynthesisUtterance(shape.name);
    nameSpeech.lang = "en-IN";
    nameSpeech.rate = 0.95;
    nameSpeech.pitch = 1;

    const descriptionSpeech = new SpeechSynthesisUtterance(shape.description);
    descriptionSpeech.lang = "en-IN";
    descriptionSpeech.rate = 0.85;
    descriptionSpeech.pitch = 1;

    nameSpeech.onend = () => {
        window.speechSynthesis.speak(descriptionSpeech);
    };

    nameSpeech.onerror = () => setShapeLocked(false);
    descriptionSpeech.onend = () => setShapeLocked(false);
    descriptionSpeech.onerror = () => setShapeLocked(false);

    window.speechSynthesis.speak(nameSpeech);
}

function showShape(index) {
    if (shapeVoicePlaying || index < 0 || index >= shapes.length) return;

    currentShape = index;
    recordShapeProgress(index);
    const shape = shapes[index];

    shapeDisplay.className = shape.className;
    shapeDisplay.setAttribute("aria-label", shape.name);

    shapeName.textContent = shape.name;
    shapeDescription.textContent = shape.description;
    shapeCount.textContent = `Shape ${index + 1} of ${shapes.length}`;

    progressFill.style.width = `${((index + 1) / shapes.length) * 100}%`;
    progress.setAttribute("aria-valuenow", index + 1);

    document.querySelectorAll(".shape-choice").forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
    });

    setShapeLocked(true);
    speakShape(index);
}

shapes.forEach((shape, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "shape-choice";
    button.textContent = shape.name;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => showShape(index));
    shapeGrid.appendChild(button);
});

previous.addEventListener("click", () => {
    if (!shapeVoicePlaying && currentShape !== null && currentShape > 0) {
        showShape(currentShape - 1);
    }
});

next.addEventListener("click", () => {
    if (!shapeVoicePlaying && currentShape !== null && currentShape < shapes.length - 1) {
        showShape(currentShape + 1);
    }
});

shapeDisplay.className = "";
shapeDisplay.setAttribute("aria-label", "No shape selected");
shapeName.textContent = "Choose a Shape";
shapeDescription.textContent = "Select any shape below to start learning.";
shapeCount.textContent = "No shape selected";
progressFill.style.width = "0%";
progress.setAttribute("aria-valuenow", 0);
previous.disabled = true;
next.disabled = true;
