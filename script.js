 div.appendChild(label);
        });

        container.appendChild(div);
    });
}

document.getElementById("submitQuiz").addEventListener("click", () => {
    if (quizCompleted) return;

    let correct = 0;
    let unanswered = 0;

    questions.forEach((question, index) => {
        const selectedOption = document.querySelector(
            `input[name="question-${index}"]:checked`
        );

        if (!selectedOption) {
            unanswered++;
            return;
        }

        if (Number(selectedOption.value) === question.answer) {
            correct++;
        }
    });

    if (unanswered > 0) {
        alert(`Você ainda precisa responder ${unanswered} questão(ões).`);
        return;
    }

    quizCompleted = true;

    score += correct * 100;

    document.getElementById("score").textContent = score;

    const resultSection = document.getElementById("resultSection");
    const resultContent = document.getElementById("resultContent");

    resultSection.classList.remove("hidden");

    resultContent.innerHTML = `
        <p>Questões corretas: <strong>${correct} / ${questions.length}</strong></p>
        <p>Pontos obtidos nesta etapa: <strong>${correct * 100}</strong></p>
        <p>Pontuação final: <strong>${score}</strong></p>
        <p>Tempo total: <strong>${document.getElementById("timer").textContent}</strong></p>
    `;

    resultSection.scrollIntoView({
        behavior: "smooth"
    });

    document.getElementById("submitQuiz").disabled = true;
});

function resetGame() {
    clearInterval(timerInterval);

    foundWords = [];
    selected = [];
    score = 0;
    seconds = 0;
    quizCompleted = false;
    dragging = false;

    document.getElementById("timer").textContent = "00:00";
    document.getElementById("score").textContent = "0";
    document.getElementById("foundCount").textContent = `0 / ${words.length}`;

    document.getElementById("quizSection").classList.add("hidden");
    document.getElementById("resultSection").classList.add("hidden");

    document.getElementById("submitQuiz").disabled = false;

    generateGrid();
    renderGrid();
    renderWordList();
    startTimer();
}

document.getElementById("restartBtn").addEventListener("click", resetGame);

document.getElementById("newGameBtn").addEventListener("click", resetGame);

resetGame();