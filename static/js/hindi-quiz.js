const questionBank = {
    alphabets: [
        {q:"अ के बाद कौन-सा स्वर आता है?",o:["आ","इ","ई"],a:"आ"},
        {q:"आ के बाद कौन-सा स्वर आता है?",o:["इ","ई","उ"],a:"इ"},
        {q:"इ के बाद कौन-सा स्वर आता है?",o:["ई","उ","ऊ"],a:"ई"},
        {q:"ई के बाद कौन-सा स्वर आता है?",o:["उ","ऊ","ऋ"],a:"उ"},
        {q:"उ के बाद कौन-सा स्वर आता है?",o:["ऊ","ऋ","ए"],a:"ऊ"},
        {q:"क के बाद कौन-सा व्यंजन आता है?",o:["ख","ग","घ"],a:"ख"},
        {q:"ख के बाद कौन-सा व्यंजन आता है?",o:["ग","घ","ङ"],a:"ग"},
        {q:"ग के बाद कौन-सा व्यंजन आता है?",o:["घ","ङ","च"],a:"घ"},
        {q:"च के बाद कौन-सा व्यंजन आता है?",o:["छ","ज","झ"],a:"छ"},
        {q:"ट के बाद कौन-सा व्यंजन आता है?",o:["ठ","ड","ढ"],a:"ठ"}
    ],

    numbers: [
        {q:"1 के बाद कौन-सी संख्या आती है?",o:["2","3","4"],a:"2"},
        {q:"5 से पहले कौन-सी संख्या आती है?",o:["3","4","6"],a:"4"},
        {q:"एक हाथ में कितनी उंगलियाँ होती हैं?",o:["4","5","6"],a:"5"},
        {q:"9 के बाद कौन-सी संख्या आती है?",o:["8","10","11"],a:"10"},
        {q:"इनमें सबसे बड़ी संख्या कौन-सी है?",o:["3","7","2"],a:"7"},
        {q:"10 से पहले कौन-सी संख्या आती है?",o:["8","9","11"],a:"9"},
        {q:"एक साइकिल में कितने पहिए होते हैं?",o:["2","3","4"],a:"2"},
        {q:"14 के बाद कौन-सी संख्या आती है?",o:["13","15","16"],a:"15"},
        {q:"इनमें सबसे छोटी संख्या कौन-सी है?",o:["8","4","9"],a:"4"},
        {q:"एक सप्ताह में कितने दिन होते हैं?",o:["5","6","7"],a:"7"}
    ],

    colors: [
        {q:"साफ दिन में आसमान का रंग कैसा होता है?",o:["नीला","लाल","हरा"],a:"नीला"},
        {q:"पके हुए केले का रंग कैसा होता है?",o:["बैंगनी","पीला","काला"],a:"पीला"},
        {q:"घास का रंग कैसा होता है?",o:["हरा","गुलाबी","नीला"],a:"हरा"},
        {q:"टमाटर का रंग कैसा होता है?",o:["नीला","लाल","सफेद"],a:"लाल"},
        {q:"गाजर का रंग कैसा होता है?",o:["नारंगी","बैंगनी","काला"],a:"नारंगी"},
        {q:"बर्फ का रंग कैसा होता है?",o:["भूरा","सफेद","हरा"],a:"सफेद"},
        {q:"स्ट्रॉबेरी का रंग कैसा होता है?",o:["लाल","नीला","पीला"],a:"लाल"},
        {q:"कोयले का रंग कैसा होता है?",o:["गुलाबी","काला","नारंगी"],a:"काला"},
        {q:"बैंगन का सामान्य रंग कैसा होता है?",o:["बैंगनी","पीला","सफेद"],a:"बैंगनी"},
        {q:"लाल और सफेद रंग मिलाने से कौन-सा रंग बनता है?",o:["गुलाबी","हरा","नीला"],a:"गुलाबी"}
    ],

    shapes: [
        {q:"कौन-सा आकार गोल होता है?",o:["वृत्त","वर्ग","त्रिभुज"],a:"वृत्त"},
        {q:"किस आकार की तीन भुजाएँ होती हैं?",o:["वृत्त","त्रिभुज","वर्ग"],a:"त्रिभुज"},
        {q:"किस आकार की चारों भुजाएँ बराबर होती हैं?",o:["वर्ग","अंडाकार","वृत्त"],a:"वर्ग"},
        {q:"कौन-सा आकार अंडे जैसा दिखता है?",o:["आयत","अंडाकार","तारा"],a:"अंडाकार"},
        {q:"आयत की कितनी भुजाएँ होती हैं?",o:["3","4","5"],a:"4"},
        {q:"किस आकार की पाँच भुजाएँ होती हैं?",o:["पंचभुज","वृत्त","त्रिभुज"],a:"पंचभुज"},
        {q:"कौन-सा आकार हीरे जैसा दिखता है?",o:["समचतुर्भुज","वृत्त","अंडाकार"],a:"समचतुर्भुज"},
        {q:"किस आकार की छह भुजाएँ होती हैं?",o:["त्रिभुज","षट्भुज","वर्ग"],a:"षट्भुज"},
        {q:"कौन-सा आकार दिल जैसा दिखता है?",o:["दिल","घन","शंकु"],a:"दिल"},
        {q:"किस आकार की आठ भुजाएँ होती हैं?",o:["अष्टभुज","पंचभुज","अंडाकार"],a:"अष्टभुज"}
    ],

    mathematics: [
        {q:"1 + 1 कितना होता है?",o:["1","2","3"],a:"2"},
        {q:"2 + 3 कितना होता है?",o:["4","5","6"],a:"5"},
        {q:"5 - 2 कितना होता है?",o:["2","3","4"],a:"3"},
        {q:"4 + 4 कितना होता है?",o:["6","8","9"],a:"8"},
        {q:"9 - 3 कितना होता है?",o:["5","6","7"],a:"6"},
        {q:"3 + 2 कितना होता है?",o:["5","6","7"],a:"5"},
        {q:"8 - 5 कितना होता है?",o:["2","3","4"],a:"3"},
        {q:"6 + 3 कितना होता है?",o:["8","9","10"],a:"9"},
        {q:"10 - 4 कितना होता है?",o:["5","6","7"],a:"6"},
        {q:"5 + 5 कितना होता है?",o:["9","10","11"],a:"10"}
    ]
};

const categoryLabels = {
    alphabets: "हिंदी वर्णमाला",
    numbers: "संख्याएँ",
    colors: "रंग",
    shapes: "आकार",
    mathematics: "गणित"
};

const extraOptionPool = {
    alphabets: ["अ","आ","इ","ई","उ","ऊ","ऋ","ए","ऐ","ओ","औ","अं","अः","क","ख","ग","घ","ङ","च","छ","ज","झ","ञ","ट","ठ","ड","ढ","ण","त","थ","द","ध","न","प","फ","ब","भ","म","य","र","ल","व","श","ष","स","ह"],
    numbers: Array.from({length: 21}, (_, i) => String(i)),
    colors: ["नीला", "लाल", "हरा", "पीला", "नारंगी", "बैंगनी", "गुलाबी", "काला", "सफेद", "भूरा"],
    shapes: ["वृत्त", "वर्ग", "त्रिभुज", "आयत", "अंडाकार", "पंचभुज", "षट्भुज", "अष्टभुज", "समचतुर्भुज", "तारा", "दिल", "घन", "शंकु"],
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

function speak(message, onFinished = null) {
    if (!("speechSynthesis" in window)) {
        if (typeof onFinished === "function") onFinished();
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "hi-IN";
    utterance.rate = 0.78;
    utterance.pitch = 1;

    let finished = false;

    const finish = () => {
        if (finished) return;
        finished = true;

        if (typeof onFinished === "function") {
            onFinished();
        }
    };

    utterance.onend = finish;
    utterance.onerror = finish;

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

    speak(`${categoryLabels[category]} का अभ्यास शुरू करते हैं। पहले प्रश्न के लिए तैयार हो जाइए।`);

    showQuestion();
}

function formatOption(option) {
    if (
        currentCategory === "numbers" ||
        currentCategory === "mathematics"
    ) {
        const hindiDigits = String(option).replace(
            /[0-9]/g,
            digit => "०१२३४५६७८९"[Number(digit)]
        );
        return `${hindiDigits} [${option}]`;
    }

    return option;
}

function showQuestion() {
    const question = questions[questionIndex];
    answered = false;

    document.getElementById("questionCount").textContent =
        `प्रश्न ${questionIndex + 1} / 10`;

    document.getElementById("quizProgressFill").style.width =
        `${(questionIndex / 10) * 100}%`;

    questionElement.textContent = question.q;
    promptElement.textContent = "अपना उत्तर चुनें।";
    feedbackElement.textContent = "";
    feedbackElement.className = "quiz-feedback";

    document.getElementById("nextQuizQuestion").hidden = true;
    document.getElementById("finishQuiz").hidden = true;

    answersElement.innerHTML = "";

    getQuestionOptions(question).forEach(option => {
        const button = document.createElement("button");
        button.className = "quiz-answer";
        button.textContent = formatOption(option);
        button.type = "button";
        button.disabled = true;
        button.addEventListener("click", () => checkAnswer(option, button));
        answersElement.appendChild(button);
    });

    const questionButtons = [...answersElement.querySelectorAll("button")];

    speak(`प्रश्न ${questionIndex + 1}। ${question.q}`, () => {
        // Unlock only the current question after Hindi speech finishes.
        if (questions[questionIndex] !== question || answered) return;

        questionButtons.forEach(button => {
            // Previously incorrect options remain locked.
            button.disabled = button.classList.contains("try-again");
        });
    });
}

function checkAnswer(selected, selectedButton) {
    if (answered) return;

    const question = questions[questionIndex];

    if (selected === question.a) {
        answered = true;
        score++;

        selectedButton.classList.add("correct");
        feedbackElement.textContent = "🌟 बहुत बढ़िया! आपने सही उत्तर दिया!";
        feedbackElement.className = "quiz-feedback success";

        promptElement.textContent = "शाबाश! बहुत अच्छा किया!";

        answersElement.querySelectorAll("button").forEach(button => {
            button.disabled = true;
        });

        speak("बहुत बढ़िया! आपने सही उत्तर दिया। शाबाश!");

        if (questionIndex === 9) {
            document.getElementById("finishQuiz").hidden = false;
        } else {
            document.getElementById("nextQuizQuestion").hidden = false;
        }
    } else {
        selectedButton.disabled = true;
        selectedButton.classList.add("try-again");

        feedbackElement.textContent = "💛 अच्छा प्रयास! एक और उत्तर चुनकर देखें।";
        feedbackElement.className = "quiz-feedback encouragement";

        speak("अच्छा प्रयास! आप एक और उत्तर चुन सकते हैं।");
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
        `आपने 10 में से ${score} प्रश्नों के सही उत्तर दिए!`;

    document.getElementById("quizProgressFill").style.width = "100%";

    const saveStatus = document.getElementById("saveStatus");
    saveStatus.textContent = "आपका परिणाम सहेजा जा रहा है...";

    speak(`बहुत अच्छा प्रयास! आपने 10 में से ${score} अंक प्राप्त किए।`);

    try {
        const response = await fetch("/hindi/quiz/submit", {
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
            throw new Error(result.message || "परिणाम सहेजा नहीं जा सका।");
        }

        saveStatus.textContent = "✅ आपका परिणाम सफलतापूर्वक सहेजा गया!";
    } catch (error) {
        saveStatus.textContent =
            "आपका अंक ऊपर दिखाया गया है, लेकिन परिणाम सहेजा नहीं जा सका। कृपया अपने शिक्षक को बताएँ।";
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
