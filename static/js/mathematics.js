const operationSelection = document.getElementById("operationSelection");
const questionArea = document.getElementById("questionArea");

const additionButton = document.getElementById("additionButton");
const subtractionButton = document.getElementById("subtractionButton");
const changeOperation = document.getElementById("changeOperation");

const mathInstruction = document.getElementById("mathInstruction");
const mathQuestion = document.getElementById("mathQuestion");
const mathPrompt = document.getElementById("mathPrompt");
const answerGrid = document.getElementById("answerGrid");
const mathFeedback = document.getElementById("mathFeedback");
const nextQuestion = document.getElementById("nextQuestion");

const questionCount = document.getElementById("questionCount");
const correctScore = document.getElementById("correctScore");
const mathProgressFill = document.getElementById("mathProgressFill");

let currentOperation = null;
let correctAnswer = null;
let questionNumber = 0;
let score = 0;
let answered = false;
let activityCompleted = false;

const totalQuestions = 10;

let speechSequence = 0;

async function recordMathematicsProgress(operation) {
    try {
        const response = await fetch("/api/lesson-progress/item", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify({
                language: "english",
                category: "mathematics",
                item_key: operation
            })
        });

        if (!response.ok) {
            console.error("Could not save mathematics progress:", response.status);
        }
    } catch (error) {
        console.error("Mathematics progress network error:", error);
    }
}

function speak(text, rate = 0.82, onComplete = null) {
    const sequence = ++speechSequence;

    if (!("speechSynthesis" in window)) {
        if (onComplete) onComplete();
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = rate;
    utterance.pitch = 1;

    const finishSpeech = () => {
        if (sequence !== speechSequence) return;
        if (onComplete) onComplete();
    };

    utterance.onend = finishSpeech;
    utterance.onerror = finishSpeech;

    window.speechSynthesis.speak(utterance);
}

function startOperation(operation) {
    currentOperation = operation;
    activityCompleted = false;
    questionNumber = 0;
    score = 0;
    correctScore.textContent = score;

    operationSelection.hidden = true;
    questionArea.hidden = false;

    mathInstruction.textContent =
        operation === "addition" ? "Let's learn Addition!" : "Let's learn Subtraction!";

    createQuestion(true);
}

function createQuestion(isFirstQuestion = false) {
    if (questionNumber >= totalQuestions) {
        showCompletion();
        return;
    }

    questionNumber++;
    answered = false;

    let first;
    let second;

    if (currentOperation === "addition") {
        first = Math.floor(Math.random() * 10) + 1;
        second = Math.floor(Math.random() * 10) + 1;
        correctAnswer = first + second;
    } else {
        first = Math.floor(Math.random() * 10) + 1;
        second = Math.floor(Math.random() * first) + 1;
        correctAnswer = first - second;
    }

    const symbol = currentOperation === "addition" ? "+" : "−";

    mathQuestion.textContent = `${first} ${symbol} ${second} = ?`;
    mathPrompt.textContent = "Choose the correct answer.";
    questionCount.textContent = `Question ${questionNumber} of ${totalQuestions}`;

    mathProgressFill.style.width =
        `${((questionNumber - 1) / totalQuestions) * 100}%`;

    mathFeedback.textContent = "";
    mathFeedback.className = "math-feedback";
    nextQuestion.hidden = true;

    createAnswers();

    const operationName =
        currentOperation === "addition" ? "addition" : "subtraction";

    const announcement = isFirstQuestion
        ? `Let's start your first ${operationName} question. `
        : "";

    speak(
        announcement +
        `${first} ${currentOperation === "addition" ? "plus" : "minus"} ` +
        `${second}. What is the answer?`,
        0.82,
        () => {
            if (!answered) {
                document.querySelectorAll(".math-answer").forEach(button => {
                    button.disabled = false;
                });
            }
        }
    );
}

function createAnswers() {
    answerGrid.innerHTML = "";

    const options = new Set([correctAnswer]);

    while (options.size < 3) {
        const offset = Math.floor(Math.random() * 5) + 1;
        const candidate = correctAnswer + (
            Math.random() < 0.5 ? offset : -offset
        );

        if (candidate >= 0 && candidate <= 20) {
            options.add(candidate);
        }
    }

    const shuffled = Array.from(options).sort(() => Math.random() - 0.5);

    shuffled.forEach(answer => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "math-answer";
        button.disabled = true;
        button.textContent = answer;
        button.setAttribute("aria-label", `Answer ${answer}`);

        button.addEventListener("click", () => checkAnswer(answer, button));

        answerGrid.appendChild(button);
    });
}

function checkAnswer(answer, selectedButton) {
    if (answered) return;

    if (answer === correctAnswer) {
        answered = true;
        score++;

        correctScore.textContent = score;

        mathFeedback.textContent = "🌟 Excellent! Well done!";
        mathFeedback.className = "math-feedback correct-feedback";

        selectedButton.classList.add("answer-correct");

        document.querySelectorAll(".math-answer").forEach(button => {
            button.disabled = true;
        });

        nextQuestion.hidden = true;

        speak(`${answer}, Excellent! Well done!`, 0.82, () => {
            if (answered) {
                nextQuestion.hidden = false;
            }
        });

    } else {
        mathFeedback.textContent = "💛 Good try! Let's try another answer.";
        mathFeedback.className = "math-feedback retry-feedback";

        selectedButton.disabled = true;

        speak("Good try! Let's try another answer.");
    }
}

function showCompletion() {
    if (activityCompleted) return;
    activityCompleted = true;
    recordMathematicsProgress(currentOperation);
    mathQuestion.textContent = "🎉";
    mathInstruction.textContent = "You completed the activity!";
    mathPrompt.textContent = `You got ${score} out of ${totalQuestions} correct.`;

    answerGrid.innerHTML = "";
    mathFeedback.textContent = "Great effort! Keep learning!";
    mathFeedback.className = "math-feedback correct-feedback";

    nextQuestion.hidden = true;
    nextQuestion.textContent = "Practice Again ↻";

    mathProgressFill.style.width = "100%";

    speak(
        `Wonderful work! You completed the activity. You got ${score} out of ${totalQuestions} correct.`,
        0.82,
        () => {
            nextQuestion.hidden = false;
        }
    );
}

additionButton.addEventListener("click", () => {
    startOperation("addition");
});

subtractionButton.addEventListener("click", () => {
    startOperation("subtraction");
});

nextQuestion.addEventListener("click", () => {
    if (activityCompleted) {
        startOperation(currentOperation);
    } else if (questionNumber >= totalQuestions) {
        showCompletion();
    } else {
        createQuestion();
    }
});

changeOperation.addEventListener("click", () => {
    speechSequence++;
    window.speechSynthesis.cancel();

    questionArea.hidden = true;
    operationSelection.hidden = false;

    currentOperation = null;
    questionNumber = 0;
    score = 0;
});
