
const questionBank = {
    alphabets: [
        {q:"ಕನ್ನಡ ವರ್ಣಮಾಲೆಯಲ್ಲಿ ಅಕ್ಷರವನ್ನು ಗುರುತಿಸಿ: ಅ",o:["ಅ","ಆ","ಇ","ಈ"],a:"ಅ",v:"🔤"},
        {q:"'ಆನೆ' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?",o:["ಅ","ಆ","ಇ","ಉ"],a:"ಆ",v:"🐘"},
        {q:"'ಇಲಿ' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?",o:["ಈ","ಇ","ಉ","ಊ"],a:"ಇ",v:"🐭"},
        {q:"'ಉಡುಗೆ' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?",o:["ಊ","ಋ","ಉ","ಎ"],a:"ಉ",v:"👕"},
        {q:"'ಎಲೆ' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?",o:["ಏ","ಐ","ಒ","ಎ"],a:"ಎ",v:"🍃"},
        {q:"'ಮನೆ' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?",o:["ಮ","ನ","ಬ","ಕ"],a:"ಮ",v:"🏠"},
        {q:"'ಕಮಲ' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?",o:["ಗ","ಕ","ಚ","ಜ"],a:"ಕ",v:"🌸"},
        {q:"'ಹಣ್ಣು' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?",o:["ಪ","ಬ","ಹ","ಮ"],a:"ಹ",v:"🍎"},
        {q:"'ನಾಯಿ' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?",o:["ನ","ಣ","ಲ","ರ"],a:"ನ",v:"🐕"},
        {q:"'ಮೀನು' ಪದದ ಮೊದಲ ಅಕ್ಷರ ಯಾವುದು?",o:["ಮ","ಯ","ವ","ಸ"],a:"ಮ",v:"🐟"}
    ],
    numbers: [
        {q:"1 ನಂತರ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?",o:["2","3","4","5"],a:"2",v:"1️⃣"},
        {q:"3 ಕ್ಕಿಂತ ಮೊದಲು ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?",o:["1","2","4","5"],a:"2",v:"🔢"},
        {q:"ಒಂದು ಕೈಯಲ್ಲಿ ಎಷ್ಟು ಬೆರಳುಗಳಿವೆ?",o:["3","4","5","6"],a:"5",v:"✋"},
        {q:"2 + 1 ಎಷ್ಟು?",o:["2","3","4","5"],a:"3",v:"➕"},
        {q:"5 ನಂತರ ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?",o:["4","6","7","8"],a:"6",v:"🔢"},
        {q:"ಒಂದು ವಾರದಲ್ಲಿ ಎಷ್ಟು ದಿನಗಳಿವೆ?",o:["5","6","7","8"],a:"7",v:"📅"},
        {q:"10 ಕ್ಕಿಂತ ಮೊದಲು ಬರುವ ಸಂಖ್ಯೆ ಯಾವುದು?",o:["8","9","11","12"],a:"9",v:"🔟"},
        {q:"ಸೈಕಲ್‌ಗೆ ಎಷ್ಟು ಚಕ್ರಗಳಿವೆ?",o:["1","2","3","4"],a:"2",v:"🚲"},
        {q:"ಯಾವುದು ದೊಡ್ಡ ಸಂಖ್ಯೆ?",o:["3","5","8","2"],a:"8",v:"🔢"},
        {q:"ಒಂದು ಜೋಡಿಯಲ್ಲಿ ಎಷ್ಟು ವಸ್ತುಗಳಿರುತ್ತವೆ?",o:["1","2","3","4"],a:"2",v:"👟"}
    ],
    colors: [
        {q:"ಆಕಾಶದ ಬಣ್ಣ ಯಾವುದು?",o:["ನೀಲಿ","ಕೆಂಪು","ಹಸಿರು","ಕಪ್ಪು"],a:"ನೀಲಿ",v:"🌤️"},
        {q:"ಹುಲ್ಲಿನ ಬಣ್ಣ ಯಾವುದು?",o:["ಹಳದಿ","ಹಸಿರು","ನೀಲಿ","ಬಿಳಿ"],a:"ಹಸಿರು",v:"🌱"},
        {q:"ಮಾಗಿದ ಬಾಳೆಹಣ್ಣಿನ ಬಣ್ಣ ಯಾವುದು?",o:["ಕೆಂಪು","ನೀಲಿ","ಹಳದಿ","ಕಪ್ಪು"],a:"ಹಳದಿ",v:"🍌"},
        {q:"ಟೊಮೇಟೊ ಸಾಮಾನ್ಯವಾಗಿ ಯಾವ ಬಣ್ಣದಲ್ಲಿರುತ್ತದೆ?",o:["ಬಿಳಿ","ಕೆಂಪು","ನೀಲಿ","ನೇರಳೆ"],a:"ಕೆಂಪು",v:"🍅"},
        {q:"ಹಾಲಿನ ಬಣ್ಣ ಯಾವುದು?",o:["ಕಪ್ಪು","ಹಸಿರು","ಬಿಳಿ","ಕಂದು"],a:"ಬಿಳಿ",v:"🥛"},
        {q:"ಕಿತ್ತಳೆ ಹಣ್ಣಿನ ಬಣ್ಣ ಯಾವುದು?",o:["ನೇರಳೆ","ಕಿತ್ತಳೆ","ನೀಲಿ","ಗುಲಾಬಿ"],a:"ಕಿತ್ತಳೆ",v:"🍊"},
        {q:"ಕಲ್ಲಿದ್ದಲಿನ ಬಣ್ಣ ಯಾವುದು?",o:["ಕಪ್ಪು","ಹಳದಿ","ಬಿಳಿ","ಹಸಿರು"],a:"ಕಪ್ಪು",v:"⚫"},
        {q:"ಸ್ಟ್ರಾಬೆರಿ ಹಣ್ಣಿನ ಬಣ್ಣ ಯಾವುದು?",o:["ನೀಲಿ","ಹಸಿರು","ಕೆಂಪು","ಬಿಳಿ"],a:"ಕೆಂಪು",v:"🍓"},
        {q:"ಸೂರ್ಯನ ಚಿತ್ರಗಳಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸುವ ಬಣ್ಣ ಯಾವುದು?",o:["ಹಳದಿ","ಕಪ್ಪು","ನೀಲಿ","ಕಂದು"],a:"ಹಳದಿ",v:"☀️"},
        {q:"ನೇರಳೆ ಬಣ್ಣದ ಬದನೆಕಾಯಿ ಯಾವ ಬಣ್ಣದಲ್ಲಿರುತ್ತದೆ?",o:["ಹಸಿರು","ನೇರಳೆ","ಬಿಳಿ","ಕಿತ್ತಳೆ"],a:"ನೇರಳೆ",v:"🍆"}
    ],
    shapes: [
        {q:"ಯಾವ ಆಕಾರವು ದುಂಡಾಗಿರುತ್ತದೆ?",o:["ವೃತ್ತ","ಚೌಕ","ತ್ರಿಕೋನ","ಆಯತ"],a:"ವೃತ್ತ",v:"⚪"},
        {q:"ಯಾವ ಆಕಾರಕ್ಕೆ ಮೂರು ಬದಿಗಳಿವೆ?",o:["ವೃತ್ತ","ತ್ರಿಕೋನ","ಚೌಕ","ಆಯತ"],a:"ತ್ರಿಕೋನ",v:"🔺"},
        {q:"ಯಾವ ಆಕಾರಕ್ಕೆ ನಾಲ್ಕು ಸಮಾನ ಬದಿಗಳಿವೆ?",o:["ವೃತ್ತ","ಅಂಡಾಕಾರ","ಚೌಕ","ತ್ರಿಕೋನ"],a:"ಚೌಕ",v:"🟦"},
        {q:"ಮೊಟ್ಟೆಯಂತೆ ಕಾಣುವ ಆಕಾರ ಯಾವುದು?",o:["ವೃತ್ತ","ಅಂಡಾಕಾರ","ಚೌಕ","ತ್ರಿಕೋನ"],a:"ಅಂಡಾಕಾರ",v:"🥚"},
        {q:"ಆಯತಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿವೆ?",o:["2","3","4","5"],a:"4",v:"▭"},
        {q:"ಚಕ್ರವು ಯಾವ ಆಕಾರದಲ್ಲಿರುತ್ತದೆ?",o:["ವೃತ್ತ","ಚೌಕ","ತ್ರಿಕೋನ","ಆಯತ"],a:"ವೃತ್ತ",v:"🛞"},
        {q:"ಯಾವ ಆಕಾರಕ್ಕೆ ಐದು ಬದಿಗಳಿವೆ?",o:["ಷಟ್ಕೋನ","ಪಂಚಭುಜ","ವೃತ್ತ","ಚೌಕ"],a:"ಪಂಚಭುಜ",v:"⬠"},
        {q:"ಯಾವ ಆಕಾರಕ್ಕೆ ಆರು ಬದಿಗಳಿವೆ?",o:["ತ್ರಿಕೋನ","ಚೌಕ","ಷಟ್ಕೋನ","ವೃತ್ತ"],a:"ಷಟ್ಕೋನ",v:"⬡"},
        {q:"ಗಡಿಯಾರದ ಮುಖ ಸಾಮಾನ್ಯವಾಗಿ ಯಾವ ಆಕಾರದಲ್ಲಿರುತ್ತದೆ?",o:["ವೃತ್ತ","ತ್ರಿಕೋನ","ಚೌಕ","ಪಂಚಭುಜ"],a:"ವೃತ್ತ",v:"🕒"},
        {q:"ಯಾವ ಆಕಾರಕ್ಕೆ ಯಾವುದೇ ಮೂಲೆಗಳಿಲ್ಲ?",o:["ಚೌಕ","ತ್ರಿಕೋನ","ವೃತ್ತ","ಆಯತ"],a:"ವೃತ್ತ",v:"⭕"}
    ],
    mathematics: [
        {q:"1 + 1 ಎಷ್ಟು?",o:["1","2","3","4"],a:"2",v:"🧮"},
        {q:"2 + 3 ಎಷ್ಟು?",o:["4","5","6","7"],a:"5",v:"➕"},
        {q:"5 - 2 ಎಷ್ಟು?",o:["2","3","4","5"],a:"3",v:"➖"},
        {q:"4 + 4 ಎಷ್ಟು?",o:["6","7","8","9"],a:"8",v:"🧮"},
        {q:"9 - 3 ಎಷ್ಟು?",o:["5","6","7","8"],a:"6",v:"➖"},
        {q:"3 + 2 ಎಷ್ಟು?",o:["4","5","6","7"],a:"5",v:"➕"},
        {q:"8 - 5 ಎಷ್ಟು?",o:["2","3","4","5"],a:"3",v:"➖"},
        {q:"6 + 3 ಎಷ್ಟು?",o:["7","8","9","10"],a:"9",v:"➕"},
        {q:"10 - 4 ಎಷ್ಟು?",o:["5","6","7","8"],a:"6",v:"🧮"},
        {q:"5 + 5 ಎಷ್ಟು?",o:["8","9","10","11"],a:"10",v:"🔟"}
    ]
};

const categoryLabels = {
    alphabets:"ಅಕ್ಷರಗಳು",
    numbers:"ಸಂಖ್ಯೆಗಳು",
    colors:"ಬಣ್ಣಗಳು",
    shapes:"ಆಕಾರಗಳು",
    mathematics:"ಸರಳ ಗಣಿತ"
};

let currentCategory = null;
let questions = [];
let questionIndex = 0;
let score = 0;
let answered = false;

const categorySelection = document.getElementById("categorySelection");
const questionArea = document.getElementById("questionArea");
const completionArea = document.getElementById("quizCompletion");
const questionElement = document.getElementById("quizQuestion");
const answersElement = document.getElementById("quizAnswers");
const feedbackElement = document.getElementById("quizFeedback");

function shuffleItems(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}


let quizAudio = null;

function playQuizAudio(filename, onFinished = null) {
    if (quizAudio) {
        quizAudio.pause();
        quizAudio.currentTime = 0;
    }

    const audio = new Audio(
        `/static/audio/kannada_quiz/${filename}.mp3`
    );

    quizAudio = audio;
    let finished = false;

    const finish = () => {
        if (finished || quizAudio !== audio) return;
        finished = true;
        quizAudio = null;

        if (typeof onFinished === "function") {
            onFinished();
        }
    };

    audio.addEventListener("ended", finish, { once: true });
    audio.addEventListener("error", finish, { once: true });

    audio.play().catch(error => {
        console.warn("Kannada audio playback failed:", error);
        finish();
    });
}




function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    if (quizAudio) {
        quizAudio.pause();
        quizAudio.currentTime = 0;
        quizAudio = null;
    }
}

function startQuiz(category) {
    stopSpeech();
    currentCategory = category;
    // Assign each recording to its original question BEFORE shuffling.
    questions = questionBank[category].map((question, index) => ({
        ...question,
        questionNumber: index + 1,
        audioFile: `${category}-${index + 1}`
    }));
    questionIndex = 0;
    score = 0;
    answered = false;

    categorySelection.hidden = true;
    completionArea.hidden = true;
    questionArea.hidden = false;

    document.getElementById("categoryName").textContent = categoryLabels[category];
    showQuestion();
}

function speakCurrentQuestion() {
    const question = questions[questionIndex];
    if (!question) return;

    const buttons = [...answersElement.querySelectorAll("button")];

    // Lock every option while the question and options are spoken.
    buttons.forEach(button => {
        button.disabled = true;
    });

    playQuizAudio(question.audioFile, () => {
        // Do not unlock an old question or an already answered question.
        if (questions[questionIndex] !== question || answered) return;

        buttons.forEach(button => {
            // Keep previously incorrect options disabled.
            button.disabled = button.classList.contains("try-again");
        });
    });
}

function showQuestion() {
    const question = questions[questionIndex];
    answered = false;

    document.getElementById("questionCount").textContent =
        `ಪ್ರಶ್ನೆ ${question.questionNumber} / 10`;
    document.getElementById("quizProgressFill").style.width =
        `${(questionIndex / 10) * 100}%`;

    questionElement.textContent = question.q;
    document.getElementById("questionVisual").textContent = question.v;
    document.getElementById("quizPrompt").textContent = "ಸರಿಯಾದ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.";
    feedbackElement.textContent = "";
    feedbackElement.className = "kq-feedback";
    document.getElementById("nextQuizQuestion").hidden = true;
    document.getElementById("finishQuiz").hidden = true;

    answersElement.innerHTML = "";

    // Keep option order identical to the prerecorded audio.
    question.o.forEach(option => {
        const button = document.createElement("button");
        button.className = "kq-answer";
        button.textContent = option;
        button.type = "button";
        button.addEventListener("click", () => checkAnswer(option, button));
        answersElement.appendChild(button);
    });

    speakCurrentQuestion();
}

function checkAnswer(selected, selectedButton) {
    if (answered) return;

    const question = questions[questionIndex];

    if (selected === question.a) {
        answered = true;
        score++;
        selectedButton.classList.add("correct");
        feedbackElement.textContent = "🌟 ಬಹಳ ಚೆನ್ನಾಗಿದೆ! ಸರಿಯಾದ ಉತ್ತರ!";
        feedbackElement.className = "kq-feedback success";
        document.getElementById("quizPrompt").textContent = "ಅದ್ಭುತ! ಮುಂದುವರಿಯೋಣ.";

        answersElement.querySelectorAll("button").forEach(button => {
            button.disabled = true;
        });

        playQuizAudio("correct");

        if (questionIndex === 9) {
            document.getElementById("finishQuiz").hidden = false;
        } else {
            document.getElementById("nextQuizQuestion").hidden = false;
        }
    } else {
        selectedButton.disabled = true;
        selectedButton.classList.add("try-again");
        feedbackElement.textContent = "💛 ಪರವಾಗಿಲ್ಲ! ಮತ್ತೊಂದು ಉತ್ತರ ಪ್ರಯತ್ನಿಸಿ.";
        feedbackElement.className = "kq-feedback encouragement";
        playQuizAudio("try-again");
    }
}

function nextQuestion() {
    if (!answered) return;
    stopSpeech();
    questionIndex++;
    showQuestion();
}

async function finishQuiz() {
    stopSpeech();
    questionArea.hidden = true;
    completionArea.hidden = false;

    document.getElementById("finalScore").textContent =
        `ನೀವು 10 ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ${score} ಸರಿಯಾದ ಉತ್ತರಗಳನ್ನು ನೀಡಿದ್ದೀರಿ!`;

    document.getElementById("quizProgressFill").style.width = "100%";

    const saveStatus = document.getElementById("saveStatus");
    saveStatus.textContent = "ನಿಮ್ಮ ಫಲಿತಾಂಶ ಉಳಿಸಲಾಗುತ್ತಿದೆ...";
    playQuizAudio("well-done");

    try {
        const response = await fetch("/kannada-quiz/submit", {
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
            throw new Error(result.message || "Unable to save");
        }
        saveStatus.textContent = "✅ ನಿಮ್ಮ ಫಲಿತಾಂಶ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!";
    } catch (error) {
        saveStatus.textContent =
            "ಅಂಕಗಳು ತೋರಿಸಲಾಗಿದೆ. ಆದರೆ ಫಲಿತಾಂಶ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.";
    }
}

function returnToCategories() {
    stopSpeech();
    questionArea.hidden = true;
    completionArea.hidden = true;
    categorySelection.hidden = false;
}

document.querySelectorAll(".kq-category").forEach(button => {
    button.addEventListener("click", () => startQuiz(button.dataset.category));
});

document.getElementById("nextQuizQuestion").addEventListener("click", nextQuestion);
document.getElementById("finishQuiz").addEventListener("click", finishQuiz);
document.getElementById("practiceAgain").addEventListener("click", () => startQuiz(currentCategory));
document.getElementById("backToCategories").addEventListener("click", returnToCategories);
document.getElementById("speakQuestion").addEventListener("click", () => {
    const question = questions[questionIndex];
    if (question) speakCurrentQuestion();
});

window.addEventListener("beforeunload", stopSpeech);
