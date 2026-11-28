/* =========================================
   KANNADA MATHEMATICS - EDUCARE
   Uses original Kannada Numbers MP3 recordings
========================================= */

(() => {
    "use strict";

    const TOTAL_QUESTIONS = 10;
    const AUDIO_PATH = "/static/audio/numbers/";

    const elements = {
        selection: document.getElementById("kmOperationSelection"),
        questionArea: document.getElementById("kmQuestionArea"),
        additionButton: document.getElementById("kmAdditionButton"),
        subtractionButton: document.getElementById("kmSubtractionButton"),
        changeOperation: document.getElementById("kmChangeOperation"),
        questionCount: document.getElementById("kmQuestionCount"),
        progressFill: document.getElementById("kmProgressFill"),
        instruction: document.getElementById("kmInstruction"),
        question: document.getElementById("kmQuestion"),
        prompt: document.getElementById("kmPrompt"),
        answerGrid: document.getElementById("kmAnswerGrid"),
        feedback: document.getElementById("kmFeedback"),
        nextButton: document.getElementById("kmNextQuestion"),
        correctScore: document.getElementById("kmCorrectScore")
    };

    let operation = "addition";
    let questionNumber = 0;
    let score = 0;
    let currentAnswer = 0;
    let answered = false;
    let questionReady = false;

    let activityCompleted = false;

    // Display Kannada digits together with their English equivalents.
    function formatNumber(value) {
        const kannadaDigits = ["೦", "೧", "೨", "೩", "೪",
                               "೫", "೬", "೭", "೮", "೯"];

        const english = String(value);
        const kannada = english.replace(/[0-9]/g, digit =>
            kannadaDigits[Number(digit)]
        );

        return `${kannada} (${english})`;
    }


    let answerButtons = [];
    let currentNumberAudio = null;
    let audioSequenceToken = 0;
    let audioPauseTimer = null;

    // Stop current audio and invalidate any previous sequence.
    let audioContext = null;
    let scheduledAudioSources = [];

    function stopAudio() {
        audioSequenceToken++;

        if (audioPauseTimer !== null) {
            clearTimeout(audioPauseTimer);
            audioPauseTimer = null;
        }

        scheduledAudioSources.forEach(source => {
            try {
                source.onended = null;
                source.stop();
            } catch (error) {}
        });

        scheduledAudioSources = [];
        currentNumberAudio = null;
    }

    // Play all Kannada clips on one continuous audio timeline.
    async function playQuestionAudio(audioFiles, onComplete = () => {}) {
        stopAudio();

        const token = audioSequenceToken;
        let completed = false;

        function finish(success) {
            if (completed || token !== audioSequenceToken) return;

            completed = true;
            scheduledAudioSources = [];
            currentNumberAudio = null;

            if (!success) {
                elements.feedback.textContent =
                    "ಧ್ವನಿ ಪ್ಲೇ ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.";
                elements.feedback.className = "km-feedback try-again";
            }

            onComplete(success);
        }

        try {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) {
                throw new Error("Web Audio API unavailable");
            }

            if (!audioContext) {
                audioContext = new AudioContextClass();
            }

            await audioContext.resume();

            const buffers = await Promise.all(
                audioFiles.map(async file => {
                    const response = await fetch(file);

                    if (!response.ok) {
                        throw new Error("Cannot load " + file);
                    }

                    const data = await response.arrayBuffer();
                    return await audioContext.decodeAudioData(data);
                })
            );

            if (token !== audioSequenceToken) return;

            let startTime = audioContext.currentTime + 0.03;

            buffers.forEach((buffer, index) => {
                const source = audioContext.createBufferSource();

                source.buffer = buffer;
                source.playbackRate.value = 1.0;
                source.connect(audioContext.destination);

                scheduledAudioSources.push(source);

                if (index === buffers.length - 1) {
                    source.onended = () => finish(true);
                }

                source.start(startTime);

                // 10ms between clips; speech itself is not accelerated.
                startTime += buffer.duration + 0.01;
            });

        } catch (error) {
            console.error("Kannada audio error:", error);
            finish(false);
        }
    }

    function setAnswersEnabled(enabled) {
        answerButtons.forEach(button => {
            button.disabled = !enabled;
        });
    }

    function createQuestion() {
        stopAudio();

        answered = false;
        questionReady = false;

        elements.feedback.textContent = "";
        elements.feedback.className = "km-feedback";
        elements.nextButton.hidden = true;
        elements.answerGrid.innerHTML = "";
        elements.prompt.textContent = "ಸರಿಯಾದ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.";

        let first;
        let second;

        if (operation === "addition") {
            first = Math.floor(Math.random() * 10) + 1;
            second = Math.floor(Math.random() * 10) + 1;

            currentAnswer = first + second;
            elements.instruction.textContent = "ಸಂಕಲನ ಮಾಡಿ";
        } else {
            first = Math.floor(Math.random() * 10) + 1;

            // Both operands are at least 1 because 0.mp3 is unavailable.
            second = Math.floor(Math.random() * first) + 1;

            currentAnswer = first - second;
            elements.instruction.textContent = "ವ್ಯವಕಲನ ಮಾಡಿ";
        }

        elements.question.textContent =
            `${formatNumber(first)} ${operation === "addition" ? "+" : "−"} ${formatNumber(second)} = ?`;

        elements.questionCount.textContent =
            `ಪ್ರಶ್ನೆ ${formatNumber(questionNumber + 1)} / ${formatNumber(TOTAL_QUESTIONS)}`;

        elements.progressFill.style.width =
            `${(questionNumber / TOTAL_QUESTIONS) * 100}%`;

        elements.correctScore.textContent = formatNumber(score);

        const choices = new Set([currentAnswer]);

        while (choices.size < 3) {
            const candidate =
                currentAnswer + Math.floor(Math.random() * 9) - 4;

            if (candidate >= 0 && candidate <= 20) {
                choices.add(candidate);
            }
        }

        const shuffledChoices = Array.from(choices).sort(
            () => Math.random() - 0.5
        );

        answerButtons = shuffledChoices.map(answer => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "km-answer-button";
            button.textContent = formatNumber(answer);
            button.disabled = true;

            button.addEventListener("click", () => {
                checkAnswer(answer, button);
            });

            elements.answerGrid.appendChild(button);
            return button;
        });

        // Speak the complete Kannada mathematics question.
        const audioFiles = operation === "addition"
            ? [
                `${AUDIO_PATH}${first}.mp3`,
                `${AUDIO_PATH}math_and.mp3`,
                `${AUDIO_PATH}${second}.mp3`,
                `${AUDIO_PATH}addition_question.mp3`
              ]
            : [
                `${AUDIO_PATH}${first}.mp3`,
                `${AUDIO_PATH}math_and.mp3`,
                `${AUDIO_PATH}${second}.mp3`,
                `${AUDIO_PATH}subtraction_question.mp3`
              ];

        playQuestionAudio(audioFiles, success => {
            if (!success) {
                questionReady = false;
                return;
            }

            questionReady = true;
            setAnswersEnabled(true);
        });
    }

    function checkAnswer(selectedAnswer, selectedButton) {
        if (!questionReady || answered) return;

        if (selectedAnswer === currentAnswer) {
            answered = true;
            questionReady = false;
            score++;

            selectedButton.classList.add("correct");
            setAnswersEnabled(false);

            elements.feedback.textContent =
                "ಅದ್ಭುತ! ಸರಿಯಾದ ಉತ್ತರ! 🎉";
            elements.feedback.className = "km-feedback success";

            elements.correctScore.textContent = formatNumber(score);

            // Speak the selected answer number, then Kannada feedback.
            playQuestionAudio([
                `${AUDIO_PATH}${selectedAnswer}.mp3`,
                `${AUDIO_PATH}correct_answer.mp3`
            ]);


            // Feedback is visual; no different synthetic voice is used.
            elements.nextButton.hidden = false;
            elements.nextButton.focus();

        } else {
            selectedButton.disabled = true;
            selectedButton.classList.add("incorrect");

            elements.feedback.textContent =
                "ಪರವಾಗಿಲ್ಲ! ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.";
            elements.feedback.className = "km-feedback try-again";

            // Let the student try another answer.
            questionReady = true;
        }
    }

    function startActivity(selectedOperation) {
        stopAudio();

        operation = selectedOperation;
        questionNumber = 0;
        score = 0;
        activityCompleted = false;

        elements.selection.hidden = true;
        elements.questionArea.hidden = false;

        elements.nextButton.textContent = "ಮುಂದಿನ ಪ್ರಶ್ನೆ →";
        createQuestion();
    }

    function nextQuestion() {
        if (activityCompleted) {
            restartActivity();
            return;
        }

        if (!answered) return;

        stopAudio();
        questionNumber++;

        if (questionNumber >= TOTAL_QUESTIONS) {
            showResults();
            return;
        }

        createQuestion();
    }

    function showResults() {
        stopAudio();
        activityCompleted = true;

        elements.progressFill.style.width = "100%";
        elements.questionCount.textContent = "ಚಟುವಟಿಕೆ ಪೂರ್ಣಗೊಂಡಿದೆ!";
        elements.instruction.textContent = "ಅಭಿನಂದನೆಗಳು! 🎉";
        elements.question.textContent =
            `${formatNumber(score)} / ${formatNumber(TOTAL_QUESTIONS)}`;
        elements.prompt.textContent =
            "ನೀವು ಚಟುವಟಿಕೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.";

        elements.answerGrid.innerHTML = "";

        elements.feedback.textContent =
            `ನೀವು ${formatNumber(TOTAL_QUESTIONS)} ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ${formatNumber(score)} ಸರಿಯಾದ ಉತ್ತರಗಳನ್ನು ನೀಡಿದ್ದೀರಿ!`;

        elements.feedback.className = "km-feedback success";
        elements.correctScore.textContent = score;

        elements.nextButton.hidden = false;
        elements.nextButton.textContent = "ಮತ್ತೊಮ್ಮೆ ಅಭ್ಯಾಸ ಮಾಡಿ";
    }

    function restartActivity() {
        startActivity(operation);
    }

    function changeOperation() {
        stopAudio();

        elements.questionArea.hidden = true;
        elements.selection.hidden = false;

        elements.nextButton.textContent = "ಮುಂದಿನ ಪ್ರಶ್ನೆ →";
    }

    elements.additionButton.addEventListener("click", () => {
        startActivity("addition");
    });

    elements.subtractionButton.addEventListener("click", () => {
        startActivity("subtraction");
    });

    elements.changeOperation.addEventListener("click", changeOperation);
    elements.nextButton.addEventListener("click", nextQuestion);

    window.addEventListener("beforeunload", stopAudio);

})();
