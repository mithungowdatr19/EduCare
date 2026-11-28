const questionBank = {
    alphabets: [
        {q:"Which letter comes after A?",o:["B","C","D"],a:"B"},
        {q:"Which letter comes before D?",o:["C","E","F"],a:"C"},
        {q:"Which letter starts the word Apple?",o:["A","B","C"],a:"A"},
        {q:"Which letter comes after E?",o:["F","G","D"],a:"F"},
        {q:"Which letter starts the word Ball?",o:["C","A","B"],a:"B"},
        {q:"Which letter comes before H?",o:["G","I","J"],a:"G"},
        {q:"Which letter starts the word Cat?",o:["K","C","D"],a:"C"},
        {q:"Which letter comes after M?",o:["L","N","O"],a:"N"},
        {q:"Which letter starts the word Dog?",o:["D","E","F"],a:"D"},
        {q:"Which letter comes after Y?",o:["X","Z","W"],a:"Z"}
    ],

    numbers: [
        {q:"What number comes after 1?",o:["2","3","4"],a:"2"},
        {q:"What number comes before 5?",o:["3","4","6"],a:"4"},
        {q:"How many fingers are on one hand?",o:["4","5","6"],a:"5"},
        {q:"What number comes after 9?",o:["8","10","11"],a:"10"},
        {q:"Which number is bigger?",o:["3","7","2"],a:"7"},
        {q:"What number comes before 10?",o:["8","9","11"],a:"9"},
        {q:"How many wheels does a bicycle have?",o:["2","3","4"],a:"2"},
        {q:"What number comes after 14?",o:["13","15","16"],a:"15"},
        {q:"Which number is smaller?",o:["8","4","9"],a:"4"},
        {q:"How many days are in one week?",o:["5","6","7"],a:"7"}
    ],

    colors: [
        {q:"What color is the sky on a clear day?",o:["Blue","Red","Green"],a:"Blue"},
        {q:"What color is a ripe banana?",o:["Purple","Yellow","Black"],a:"Yellow"},
        {q:"What color is grass?",o:["Green","Pink","Blue"],a:"Green"},
        {q:"What color is a tomato?",o:["Blue","Red","White"],a:"Red"},
        {q:"What color is a carrot?",o:["Orange","Purple","Black"],a:"Orange"},
        {q:"What color is snow?",o:["Brown","White","Green"],a:"White"},
        {q:"What color is a strawberry?",o:["Red","Blue","Yellow"],a:"Red"},
        {q:"What color is coal?",o:["Pink","Black","Orange"],a:"Black"},
        {q:"What color is an eggplant usually?",o:["Purple","Yellow","White"],a:"Purple"},
        {q:"What color do you get by mixing red and white?",o:["Pink","Green","Blue"],a:"Pink"}
    ],

    shapes: [
        {q:"Which shape is round?",o:["Circle","Square","Triangle"],a:"Circle"},
        {q:"Which shape has three sides?",o:["Circle","Triangle","Square"],a:"Triangle"},
        {q:"Which shape has four equal sides?",o:["Square","Oval","Circle"],a:"Square"},
        {q:"Which shape looks like an egg?",o:["Rectangle","Oval","Star"],a:"Oval"},
        {q:"How many sides does a rectangle have?",o:["3","4","5"],a:"4"},
        {q:"Which shape has five sides?",o:["Pentagon","Circle","Triangle"],a:"Pentagon"},
        {q:"Which shape looks like a diamond?",o:["Rhombus","Circle","Oval"],a:"Rhombus"},
        {q:"Which shape has six sides?",o:["Triangle","Hexagon","Square"],a:"Hexagon"},
        {q:"Which shape looks like a heart?",o:["Heart","Cube","Cone"],a:"Heart"},
        {q:"Which shape has eight sides?",o:["Octagon","Pentagon","Oval"],a:"Octagon"}
    ],

    mathematics: [
        {q:"What is 1 + 1?",o:["1","2","3"],a:"2"},
        {q:"What is 2 + 3?",o:["4","5","6"],a:"5"},
        {q:"What is 5 - 2?",o:["2","3","4"],a:"3"},
        {q:"What is 4 + 4?",o:["6","8","9"],a:"8"},
        {q:"What is 9 - 3?",o:["5","6","7"],a:"6"},
        {q:"What is 3 + 2?",o:["5","6","7"],a:"5"},
        {q:"What is 8 - 5?",o:["2","3","4"],a:"3"},
        {q:"What is 6 + 3?",o:["8","9","10"],a:"9"},
        {q:"What is 10 - 4?",o:["5","6","7"],a:"6"},
        {q:"What is 5 + 5?",o:["9","10","11"],a:"10"}
    ]
};

const categoryLabels = {
    alphabets: "Alphabets",
    numbers: "Numbers",
    colors: "Colors",
    shapes: "Shapes",
    mathematics: "Mathematics"
};

const extraOptionPool = {
    alphabets: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z".split(" "),
    numbers: Array.from({length: 21}, (_, i) => String(i)),
    colors: ["Blue", "Red", "Green", "Yellow", "Orange", "Purple", "Pink", "Black", "White", "Brown"],
    shapes: ["Circle", "Square", "Triangle", "Rectangle", "Oval", "Pentagon", "Hexagon", "Octagon", "Rhombus", "Star", "Heart", "Cube", "Cone"],
    mathematics: Array.from({length: 21}, (_, i) => String(i))
};

function shuffleItems(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function getQuestionOptions(question) {
    const pool = extraOptionPool[currentCategory].filter(
        option => !question.o.includes(option)
    );
    const fourth = pool[Math.floor(Math.random() * pool.length)];
    return shuffleItems([...question.o, fourth]);
}

let currentCategory = null;
let questions = [];
let questionIndex = 0;
let score = 0;
let answered = false;

const categorySelection = document.getElementById("categorySelection");
const questionArea = document.getElementById("questionArea");
const completionArea = document.getElementById("quizCompletion");
const questionElement = document.getElementById("quizQuestion");
const promptElement = document.getElementById("quizPrompt");
const answersElement = document.getElementById("quizAnswers");
const feedbackElement = document.getElementById("quizFeedback");

function speak(message) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "en-IN";
    utterance.rate = 0.78;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

function startQuiz(category) {
    currentCategory = category;
    questions = shuffleItems(questionBank[category]);
    questionIndex = 0;
    score = 0;
    answered = false;

    categorySelection.hidden = true;
    completionArea.hidden = true;
    questionArea.hidden = false;

    document.getElementById("categoryName").textContent =
        categoryLabels[category];

    speak(`Let's begin your ${categoryLabels[category]} quiz. Get ready for your first question.`);

    showQuestion();
}

function showQuestion() {
    const question = questions[questionIndex];
    answered = false;

    document.getElementById("questionCount").textContent =
        `Question ${questionIndex + 1} of 10`;

    document.getElementById("quizProgressFill").style.width =
        `${(questionIndex / 10) * 100}%`;

    questionElement.textContent = question.q;
    promptElement.textContent = "Choose your answer.";
    feedbackElement.textContent = "";
    feedbackElement.className = "quiz-feedback";

    document.getElementById("nextQuizQuestion").hidden = true;
    document.getElementById("finishQuiz").hidden = true;

    answersElement.innerHTML = "";

    getQuestionOptions(question).forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "quiz-answer";
        button.textContent = option;
        button.type = "button";
        button.addEventListener("click", () => checkAnswer(option, button));
        answersElement.appendChild(button);
    });

    speak(`Question ${questionIndex + 1}. ${question.q}`);
}

function checkAnswer(selected, selectedButton) {
    if (answered) return;

    const question = questions[questionIndex];

    if (selected === question.a) {
        answered = true;
        score++;

        selectedButton.classList.add("correct");
        feedbackElement.textContent = "🌟 Excellent! You did it!";
        feedbackElement.className = "quiz-feedback success";

        promptElement.textContent = "Great job!";

        answersElement.querySelectorAll("button").forEach(button => {
            button.disabled = true;
        });

        speak("Excellent! You did it. Well done!");

        if (questionIndex === 9) {
            document.getElementById("finishQuiz").hidden = false;
        } else {
            document.getElementById("nextQuizQuestion").hidden = false;
        }
    } else {
        selectedButton.disabled = true;
        selectedButton.classList.add("try-again");

        feedbackElement.textContent = "💛 Good try! Let's try another answer.";
        feedbackElement.className = "quiz-feedback encouragement";

        speak("Good try! You can try another answer.");
    }
}

function nextQuestion() {
    if (!answered) return;

    questionIndex++;
    showQuestion();
}

async function finishQuiz() {
    questionArea.hidden = true;
    completionArea.hidden = false;

    document.getElementById("finalScore").textContent =
        `You answered ${score} out of 10 questions correctly!`;

    document.getElementById("quizProgressFill").style.width = "100%";

    const saveStatus = document.getElementById("saveStatus");
    saveStatus.textContent = "Saving your result...";

    speak(`Wonderful effort! You scored ${score} out of 10.`);

    try {
        const response = await fetch("/quiz/submit", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                category: currentCategory,
                score: score,
                total: 10
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to save.");
        }

        saveStatus.textContent = "✅ Your result has been saved!";
    } catch (error) {
        saveStatus.textContent =
            "Your score is shown above, but saving failed. Please tell your teacher.";
    }
}

function returnToCategories() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    questionArea.hidden = true;
    completionArea.hidden = true;
    categorySelection.hidden = false;
}

document.querySelectorAll(".quiz-category").forEach(button => {
    button.addEventListener("click", () => {
        startQuiz(button.dataset.category);
    });
});

document.getElementById("nextQuizQuestion")
    .addEventListener("click", nextQuestion);

document.getElementById("finishQuiz")
    .addEventListener("click", finishQuiz);

document.getElementById("practiceAgain")
    .addEventListener("click", () => startQuiz(currentCategory));

document.getElementById("backToCategories")
    .addEventListener("click", returnToCategories);
