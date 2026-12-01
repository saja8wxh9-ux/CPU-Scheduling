
// 1. Question Bank
const quizQuestions = {
    fcfs: [
        {
            question: "What does FCFS stand for?",
            options: ["First Come First Served", "Fast CPU First Scheduling", "First Completed First Served", "Fixed CPU First Scheduling"],
            answer: 0,
            explanation: "FCFS executes processes in arrival order."
        },
        {
            question: "Is FCFS preemptive?",
            options: ["Yes", "No", "Sometimes", "Only with priority"],
            answer: 1,
            explanation: "FCFS is non-preemptive."
        },
        {
            question: "Which process executes first?",
            options: ["Shortest process", "Highest priority", "First arriving process", "Last arriving process"],
            answer: 2,
            explanation: "FCFS selects the first arriving process."
        },
        {
            question: "What is a common disadvantage of FCFS?",
            options: ["Time quantum", "High priority", "Low burst time", "Convoy effect"],
            answer: 3,
            explanation: "Short processes may wait behind long processes."
        },
        {
            question: "P1 and P2 arrive at time 0. P1 runs first for 5 units. What is P2's waiting time?",
            options: ["0", "2", "5", "10"],
            answer: 2,
            explanation: "P2 waits until P1 finishes at time 5."
        }
    ],

    sjf: [
        {
            question: "What does SJF stand for?",
            options: ["Shortest Job First", "Simple Job Function", "Scheduled Job First", "Shortest Jump First"],
            answer: 0,
            explanation: "SJF stands for Shortest Job First."
        },
        {
            question: "Which ready process is selected by SJF?",
            options: ["Longest burst", "Shortest burst", "Highest ID", "Latest arrival"],
            answer: 1,
            explanation: "SJF selects the shortest available burst time."
        },
        {
            question: "Can non-preemptive SJF interrupt a running process?",
            options: ["Always", "Sometimes", "No", "Only at time 0"],
            answer: 2,
            explanation: "The running process continues until completion."
        },
        {
            question: "What problem may occur in SJF?",
            options: ["Quantum expiration", "Negative burst", "Process duplication", "Starvation"],
            answer: 3,
            explanation: "Long processes may wait if short jobs keep arriving."
        },
        {
            question: "All arrive at time 0. P1=6, P2=2, P3=4. Which runs first?",
            options: ["P1", "P2", "P3", "All together"],
            answer: 1,
            explanation: "P2 has the shortest burst time."
        }
    ],

    srtf: [
        {
            question: "What does SRTF stand for?",
            options: ["Shortest Remaining Time First", "Simple Running Time First", "Shortest Response Time Function", "Scheduled Remaining Task First"],
            answer: 0,
            explanation: "SRTF stands for Shortest Remaining Time First."
        },
        {
            question: "SRTF is the preemptive version of which algorithm?",
            options: ["FCFS", "SJF", "Round Robin", "Priority"],
            answer: 1,
            explanation: "SRTF is the preemptive version of SJF."
        },
        {
            question: "When can a running process be interrupted?",
            options: ["Any arrival", "ID changes", "A shorter remaining job arrives", "Only at completion"],
            answer: 2,
            explanation: "SRTF selects the shortest remaining execution time."
        },
        {
            question: "What value does SRTF compare?",
            options: ["Process ID", "Priority", "Arrival time only", "Remaining burst time"],
            answer: 3,
            explanation: "SRTF compares remaining burst times."
        },
        {
            question: "P1 has 5 units remaining. P2 arrives with 2 units. Which runs next?",
            options: ["P1", "P2", "Both", "Neither"],
            answer: 1,
            explanation: "P2 preempts P1 because 2 is less than 5."
        }
    ],

    rr: [
        {
            question: "What is Time Quantum?",
            options: ["Maximum CPU time per turn", "Waiting time", "Arrival time", "Completion time"],
            answer: 0,
            explanation: "Time Quantum limits each CPU execution turn."
        },
        {
            question: "Which data structure is used in Round Robin?",
            options: ["Stack", "Queue", "Tree", "Graph"],
            answer: 1,
            explanation: "Round Robin uses a ready queue."
        },
        {
            question: "What happens when an unfinished process uses its quantum?",
            options: ["It terminates", "It disappears", "It returns to the end of the queue", "Its burst increases"],
            answer: 2,
            explanation: "The unfinished process returns to the ready queue."
        },
        {
            question: "What happens when Time Quantum is very large?",
            options: ["RR becomes SRTF", "RR becomes SJF", "Processes stop", "RR behaves like FCFS"],
            answer: 3,
            explanation: "A sufficiently large quantum makes RR behave like FCFS."
        },
        {
            question: "Burst time is 7 and quantum is 3. How much remains after the first turn?",
            options: ["3", "4", "7", "0"],
            answer: 1,
            explanation: "Remaining burst time = 7 - 3 = 4."
        }
    ],

    "priority-np": [
        {
            question: "How does Priority Scheduling select a process?",
            options: ["By priority", "By process ID", "Randomly", "By quantum"],
            answer: 0,
            explanation: "The highest-priority ready process is selected."
        },
        {
            question: "Which number represents the highest priority in this simulator?",
            options: ["5", "0", "10", "20"],
            answer: 1,
            explanation: "A smaller number represents higher priority. Zero is the highest priority."
        },
        {
            question: "Can non-preemptive Priority interrupt a running process?",
            options: ["Always", "Sometimes", "No", "Every second"],
            answer: 2,
            explanation: "The running process continues until completion."
        },
        {
            question: "Which problem can affect low-priority processes?",
            options: ["Negative arrival", "Time quantum", "Duplication", "Starvation"],
            answer: 3,
            explanation: "Low-priority processes may wait indefinitely."
        },
        {
            question: "All arrive at time 0. Priorities: P1=3, P2=1, P3=2. Which runs first?",
            options: ["P1", "P2", "P3", "All together"],
            answer: 1,
            explanation: "P2 has the highest priority."
        }
    ],

    "priority-p": [
        {
            question: "Can preemptive Priority interrupt a running process?",
            options: ["Yes", "No", "Never", "Only at completion"],
            answer: 0,
            explanation: "A higher-priority process can preempt it."
        },
        {
            question: "What happens when a higher-priority process arrives?",
            options: ["It is deleted", "It preempts the lower-priority process", "Its priority increases", "The CPU stops"],
            answer: 1,
            explanation: "The higher-priority process takes control of the CPU."
        },
        {
            question: "Which technique prevents starvation by gradually increasing the priority of waiting processes?",
            options: ["FCFS", "Context Switching", "Aging", "Sorting IDs"],
            answer: 2,
            explanation: "Aging gradually increases waiting processes' priority."
        },
        {
            question: "What is a possible disadvantage of preemption?",
            options: ["No scheduling", "Negative burst", "No ready queue", "Context switching overhead"],
            answer: 3,
            explanation: "Frequent preemption may increase overhead."
        },
        {
            question: "P1 is running with priority 3. P2 arrives with priority 1. Which runs next?",
            options: ["P1", "P2", "Both", "Neither"],
            answer: 1,
            explanation: "P2 has higher priority and preempts P1."
        }
    ]
};

// 2. DOM Elements
const quizAlgorithm = document.getElementById("algorithm");
const quizContainer = document.getElementById("quiz-container");
const quizFeedback = document.getElementById("quiz-feedback");
const quizCounter = document.getElementById("quiz-counter");
const quizScore = document.getElementById("quiz-score");
const quizProgress = document.getElementById("quiz-progress-bar");
const checkAnswerButton = document.getElementById("check-answer");
const nextQuestionButton = document.getElementById("next-question");
const restartQuizButton = document.getElementById("restart-quiz");

// 3. Quiz State
let currentQuestions = [];
let currentQuestionIndex = 0;
let selectedAnswer = null;
let score = 0;
let answered = false;
let answerHistory = [];

// 4. Initialize Quiz
function initializeQuiz() {
    currentQuestions = quizQuestions[quizAlgorithm.value].map(q => {
        const options = q.options.map((text, index) => ({
            text,
            correct: index === q.answer
        }));
        for (let i = options.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [options[i], options[j]] = [options[j], options[i]];
        }
        return {
            ...q,
            options: options.map(o => o.text),
            answer: options.findIndex(o => o.correct)
        };
    }); currentQuestionIndex = 0;
    score = 0;
    answerHistory = new Array(currentQuestions.length).fill(null);
    restartQuizButton.hidden = true;
    checkAnswerButton.hidden = false;
    nextQuestionButton.hidden = false;
    displayQuestion();
}

// 5. Display Question
function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    selectedAnswer = null;
    answered = false;

    quizFeedback.textContent = "";
    quizFeedback.className = "";
    checkAnswerButton.disabled = true;
    nextQuestionButton.disabled = true;

    nextQuestionButton.textContent =
        currentQuestionIndex === currentQuestions.length - 1
            ? "Finish Quiz" : "Next Question";

    quizContainer.innerHTML = `<h3>${question.question}</h3>`;

    question.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "quiz-option";
        label.innerHTML = `
            <input type="radio" name="quiz-answer" value="${index}">
            <span>${option}</span>
        `;

        label.querySelector("input").addEventListener("change", () => {
            selectAnswer(index, label);
        });

        quizContainer.appendChild(label);
    });

    updateQuizProgress();
}

// 6. Select Answer
function selectAnswer(index, label) {
    if (answered) return;
    selectedAnswer = index;

    quizContainer.querySelectorAll(".quiz-option")
        .forEach(option => option.classList.remove("selected"));

    label.classList.add("selected");
    checkAnswerButton.disabled = false;
}

// 7. Check Answer
function checkQuizAnswer() {
    if (selectedAnswer === null || answered) return;
    answered = true;

    const question = currentQuestions[currentQuestionIndex];
    const isCorrect = selectedAnswer === question.answer;
    const options = quizContainer.querySelectorAll(".quiz-option");

    answerHistory[currentQuestionIndex] = isCorrect;
    options[question.answer].classList.add("correct");

    if (isCorrect) {
        score++;
        quizFeedback.className = "correct";
        quizFeedback.textContent = "Correct! " + question.explanation;
    } else {
        options[selectedAnswer].classList.add("incorrect");
        quizFeedback.className = "incorrect";
        quizFeedback.textContent = "Incorrect. " + question.explanation;
    }

    quizContainer.querySelectorAll("input")
        .forEach(input => input.disabled = true);

    checkAnswerButton.disabled = true;
    nextQuestionButton.disabled = false;
    updateQuizProgress();
}

// 8. Update Progress
function updateQuizProgress() {
    quizCounter.textContent =
        `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;

    quizScore.textContent = `Score: ${score} / ${currentQuestions.length}`;
    quizProgress.replaceChildren();

    answerHistory.forEach((result, index) => {
        const item = document.createElement("div");
        item.className = "quiz-progress-item";
        item.textContent = index + 1;

        if (result === true) item.classList.add("correct");
        if (result === false) item.classList.add("incorrect");

        item.title = result === null
            ? "Not answered" : result ? "Correct" : "Incorrect";

        quizProgress.appendChild(item);
    });
}

// 9. Next Question
function nextQuizQuestion() {
    if (!answered) return;

    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        finishQuiz();
    }
}

// 10. Final Results
function finishQuiz() {
    const total = currentQuestions.length;
    const percentage = (score / total) * 100;

    const incorrectQuestions = answerHistory
        .map((result, index) => result === false ? index + 1 : null)
        .filter(number => number !== null);

    quizContainer.innerHTML = `
        <div class="quiz-result">
            <h3>Quiz Completed!</h3>
            <p>Final Score: ${score} / ${total}</p>
            <p>Percentage: ${percentage.toFixed(0)}%</p>
            <p>Correct Answers: ${score}</p>
            <p>Incorrect Answers: ${total - score}</p>
            <p>Incorrect Questions: ${incorrectQuestions.join(", ") || "None"}</p>
        </div>
    `;

    quizCounter.textContent = "Quiz Completed";
    quizFeedback.textContent = "";
    quizFeedback.className = "";
    checkAnswerButton.hidden = true;
    nextQuestionButton.hidden = true;
    restartQuizButton.hidden = false;
}

// 11. Event Listeners
checkAnswerButton.addEventListener("click", checkQuizAnswer);
nextQuestionButton.addEventListener("click", nextQuizQuestion);
restartQuizButton.addEventListener("click", initializeQuiz);
quizAlgorithm.addEventListener("change", initializeQuiz);

// 12. Start Quiz
initializeQuiz();