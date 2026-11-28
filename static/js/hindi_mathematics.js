/* =========================================
   HINDI MATHEMATICS - EDUCARE
   Uses Hindi Numbers MP3 recordings
========================================= */

(() => {
    "use strict";

    const TOTAL_QUESTIONS = 10;
    const AUDIO_PATH = "/static/audio/hindi/numbers/";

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

    // Display Hindi digits together with their English equivalents.
    function formatNumber(value) {
        const hindiDigits = ["०", "१", "२", "३", "४",
                             "५", "६", "७", "८", "९"];

        const english = String(value);
        const hindi = english.replace(/[0-9]/g, digit =>
            hindiDigits[Number(digit)]
        );

        return `${hindi} (${english})`;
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

    // Play all Hindi clips on one continuous audio timeline.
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
                    "आवाज़ नहीं चल पाई। कृपया फिर से कोशिश करें।";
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
                const threshold = 0.004;
                const padding = Math.floor(buffer.sampleRate * 0.04);

                let first = buffer.length;
                let last = 0;

                for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
                    const samples = buffer.getChannelData(channel);

                    for (let i = 0; i < samples.length; i++) {
                        if (Math.abs(samples[i]) > threshold) {
                            first = Math.min(first, i);
                            last = Math.max(last, i);
                        }
                    }
                }

                if (first === buffer.length) {
                    first = 0;
                    last = buffer.length - 1;
                }

                const startFrame = Math.max(0, first - padding);
                const endFrame = Math.min(buffer.length, last + padding + 1);
                const offset = startFrame / buffer.sampleRate;
                const duration = (endFrame - startFrame) / buffer.sampleRate;

                source.buffer = buffer;
                source.playbackRate.value = 1.4;
                source.connect(audioContext.destination);

                scheduledAudioSources.push(source);

                if (index === buffers.length - 1) {
                    source.onended = () => finish(true);
                }

                source.start(startTime, offset, duration);

                // Trim silence and keep a short 15ms gap between Hindi clips.
                startTime += duration / 1.4 + 0.015;
            });

        } catch (error) {
            console.error("Hindi audio error:", error);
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
        elements.prompt.textContent = "सही उत्तर चुनें।";

        let first;
        let second;

        if (operation === "addition") {
            first = Math.floor(Math.random() * 10) + 1;
            second = Math.floor(Math.random() * 10) + 1;

            currentAnswer = first + second;
            elements.instruction.textContent = "जोड़ कीजिए";
        } else {
            first = Math.floor(Math.random() * 10) + 1;

            // Keep both operands positive; zero can still be a result.
            second = Math.floor(Math.random() * first) + 1;

            currentAnswer = first - second;
            elements.instruction.textContent = "घटाव कीजिए";
        }

        elements.question.textContent =
            `${formatNumber(first)} ${operation === "addition" ? "+" : "−"} ${formatNumber(second)} = ?`;

        elements.questionCount.textContent =
            `प्रश्न ${formatNumber(questionNumber + 1)} / ${formatNumber(TOTAL_QUESTIONS)}`;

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

        // Speak the complete Hindi mathematics question.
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
                "बहुत बढ़िया! सही उत्तर! 🎉";
            elements.feedback.className = "km-feedback success";

            elements.correctScore.textContent = formatNumber(score);

            // Speak the selected answer number, then Hindi feedback.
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
                "कोई बात नहीं! फिर से कोशिश करें।";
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

        elements.nextButton.textContent = "अगला प्रश्न →";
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
        elements.questionCount.textContent = "गतिविधि पूरी हुई!";
        elements.instruction.textContent = "बधाई हो! 🎉";
        elements.question.textContent =
            `${formatNumber(score)} / ${formatNumber(TOTAL_QUESTIONS)}`;
        elements.prompt.textContent =
            "आपने गतिविधि पूरी कर ली है।";

        elements.answerGrid.innerHTML = "";

        elements.feedback.textContent =
            `आपने ${formatNumber(TOTAL_QUESTIONS)} में से ${formatNumber(score)} सही उत्तर दिए!`;

        elements.feedback.className = "km-feedback success";
        elements.correctScore.textContent = formatNumber(score);

        elements.nextButton.hidden = false;
        elements.nextButton.textContent = "फिर से अभ्यास करें";
    }

    function restartActivity() {
        startActivity(operation);
    }

    function changeOperation() {
        stopAudio();

        elements.questionArea.hidden = true;
        elements.selection.hidden = false;

        elements.nextButton.textContent = "अगला प्रश्न →";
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
