// =====================================
// 1. Scheduling Algorithms Content
// =====================================
const algorithmContent = [
    // FCFS
    {
        id: "fcfs",
        name: "FCFS",
        fullName: "First Come First Served",
        type: "Non-Preemptive",
        definition:
            "FCFS executes processes in the order in which they arrive in the ready queue.",

        rules: [
            "The first arriving process executes first.",
            "A running process cannot be interrupted.",
            "Processes with the same arrival time follow input order."
        ],
        steps: [
            "Sort processes by arrival time.",
            "Select the first available process.",
            "Execute the process until completion.",
            "Repeat until all processes are completed."
        ],
        advantages: [
            "Simple and easy to implement.",
            "Low scheduling overhead.",
            "No starvation for finite CPU bursts."
        ],
        disadvantages: [
            "May cause the convoy effect.",
            "Short processes may wait behind long processes.",
            "Poor response time for interactive systems."
        ],
        example: {
            input: "P1: AT = 0, BT = 5 | P2: AT = 1, BT = 3 | P3: AT = 2, BT = 2",
            execution: "0 → P1 → 5 → P2 → 8 → P3 → 10",
            waiting: "P1 = 0, P2 = 4, P3 = 6",
            average: "3.33"
        }
    },

    // SJF
    {
        id: "sjf",
        name: "SJF",
        fullName: "Shortest Job First",
        type: "Non-Preemptive",
        definition:
            "SJF selects the ready process with the shortest CPU burst time.",
        rules: [
            "Select the shortest burst time among ready processes.",
            "Only arrived processes can be selected.",
            "A running process cannot be interrupted.",
            "Break ties using arrival time, then input order."
        ],
        steps: [
            "Identify all processes that have arrived.",
            "Select the process with the shortest burst time.",
            "Execute it until completion.",
            "Repeat the selection for remaining processes."
        ],
        advantages: [
            "Can reduce average waiting time.",
            "Efficient for short processes.",
            "Low context-switching overhead."
        ],
        disadvantages: [
            "Requires knowledge or estimation of burst times.",
            "Long processes may experience starvation.",
            "Cannot interrupt a running process."
        ],
        example: {
            input: "P1: AT = 0, BT = 5 | P2: AT = 0, BT = 3 | P3: AT = 0, BT = 2",
            execution: "0 → P3 → 2 → P2 → 5 → P1 → 10",
            waiting: "P1 = 5, P2 = 2, P3 = 0",
            average: "2.33"
        }
    },
    // SRTF
    {
        id: "srtf",
        name: "SRTF",
        fullName: "Shortest Remaining Time First",
        type: "Preemptive",
        definition:
            "SRTF executes the ready process with the shortest remaining CPU burst time.",
        rules: [
            "Select the process with the shortest remaining time.",
            "A newly arrived shorter process can interrupt execution.",
            "Reevaluate scheduling whenever a process arrives or completes.",
            "Keep the running process when remaining times are equal."
        ],
        steps: [
            "Identify available processes.",
            "Compare their remaining burst times.",
            "Execute the process with the shortest remaining time.",
            "Reevaluate when a new process arrives.",
            "Repeat until all processes finish."
        ],
        advantages: [
            "Provides fast service for short processes.",
            "Can reduce average waiting time.",
            "Responds to newly arriving short processes."
        ],
        disadvantages: [
            "May cause starvation of long processes.",
            "Increases context-switching overhead.",
            "Requires remaining time estimation."
        ],
        example: {
            input: "P1: AT = 0, BT = 7 | P2: AT = 2, BT = 3 | P3: AT = 3, BT = 1",
            execution: "0 → P1 → 2 → P2 → 3 → P3 → 4 → P2 → 6 → P1 → 11",
            waiting: "P1 = 4, P2 = 1, P3 = 0",
            average: "1.67"
        }
    },
    // Round Robin
    {
        id: "rr",
        name: "Round Robin",
        fullName: "Round Robin Scheduling",
        type: "Preemptive",

        definition:
            "Round Robin assigns each ready process a fixed amount of CPU time called the time quantum.",
        rules: [
            "Processes execute in ready queue order.",
            "Each process executes for at most one time quantum.",
            "Unfinished processes return to the end of the queue.",
            "Completed processes are removed from the queue.",
            "New arrivals at a quantum boundary enter before the unfinished process is requeued."
        ],
        steps: [
            "Add arrived processes to the ready queue.",
            "Select the first process.",
            "Execute it for the quantum or its remaining time.",
            "Add newly arrived processes to the queue.",
            "Return unfinished processes to the queue.",
            "Repeat until all processes finish."
        ],
        advantages: [
            "Fair CPU allocation.",
            "Good response time for interactive systems.",
            "Prevents starvation under normal scheduling conditions."
        ],
        disadvantages: [
            "Performance depends on the time quantum.",
            "Small quantum values increase context switching.",
            "Large quantum values make it behave like FCFS."
        ],
        example: {
            input: "P1: AT = 0, BT = 5 | P2: AT = 0, BT = 3 | P3: AT = 0, BT = 2 | Quantum = 2",
            execution: "0 → P1 → 2 → P2 → 4 → P3 → 6 → P1 → 8 → P2 → 9 → P1 → 10",
            waiting: "P1 = 5, P2 = 6, P3 = 4",
            average: "5.00"
        }
    },
    // Non-Preemptive Priority
    {
        id: "priority-np",
        name: "Non-Preemptive Priority",
        fullName: "Non-Preemptive Priority Scheduling",
        type: "Non-Preemptive",
        definition:
            "The CPU selects the highest-priority ready process and executes it until completion.",
        rules: [
            "A smaller priority number represents higher priority.",
            "Only arrived processes can be selected.",
            "A running process cannot be interrupted.",
            "Equal priorities follow arrival time, then input order."
        ],
        steps: [
            "Identify all ready processes.",
            "Compare their priority values.",
            "Select the highest-priority process.",
            "Execute it until completion.",
            "Repeat until all processes finish."
        ],
        advantages: [
            "Important processes receive preference.",
            "Simple priority-based decision making.",
            "Low context-switching overhead."
        ],
        disadvantages: [
            "Low-priority processes may experience starvation.",
            "Requires priority assignment.",
            "Urgent processes cannot interrupt execution."
        ],
        example: {
            input: "P1: AT = 0, BT = 4, Priority = 3 | P2: AT = 0, BT = 3, Priority = 1 | P3: AT = 0, BT = 2, Priority = 2",
            execution: "0 → P2 → 3 → P3 → 5 → P1 → 9",
            waiting: "P1 = 5, P2 = 0, P3 = 3",
            average: "2.67"
        }
    },
    // Preemptive Priority
    {
        id: "priority-p",
        name: "Preemptive Priority",
        fullName: "Preemptive Priority Scheduling",
        type: "Preemptive",
        definition:
            "A running process can be interrupted when a higher-priority process becomes ready.",
        rules: [
            "A smaller priority number represents higher priority.",
            "The highest-priority ready process executes first.",
            "A higher-priority arrival can interrupt execution.",
            "Keep the running process when priorities are equal."
        ],
        steps: [
            "Identify all ready processes.",
            "Select the highest-priority process.",
            "Execute the selected process.",
            "Reevaluate priorities when a new process arrives.",
            "Interrupt execution if a higher-priority process arrives.",
            "Repeat until all processes finish."
        ],
        advantages: [
            "Fast response for high-priority processes.",
            "Supports urgent tasks.",
            "Adapts to newly arriving processes."
        ],
        disadvantages: [
            "Low-priority processes may experience starvation.",
            "May increase context switching.",
            "Requires careful priority management."
        ],
        example: {
            input: "P1: AT = 0, BT = 6, Priority = 3 | P2: AT = 2, BT = 3, Priority = 1 | P3: AT = 3, BT = 2, Priority = 2",
            execution: "0 → P1 → 2 → P2 → 5 → P3 → 7 → P1 → 11",
            waiting: "P1 = 5, P2 = 0, P3 = 2",
            average: "2.33"
        }
    }
];
// =====================================
// 2. Generate Learning Cards
// =====================================
function renderLearningAlgorithms() {
    const container = document.getElementById(
        "learning-algorithms"
    );
    if (!container) {
        return;
    }
    container.innerHTML = algorithmContent.map(algorithm => `
        <details class="learning-card">
            <summary>
                ${algorithm.name}
            </summary>

            <div class="learning-content">
                <span class="algorithm-tag">
                    ${algorithm.type}
                </span>
                <h3>${algorithm.fullName}</h3>
                <p>${algorithm.definition}</p>
                <h4>Rules</h4>
                <ul>
                    ${algorithm.rules.map(rule =>
        `<li>${rule}</li>`
    ).join("")}
                </ul>
                <h4>How It Works</h4>
                <ol>
                    ${algorithm.steps.map(step =>
        `<li>${step}</li>`
    ).join("")}
                </ol>
                <div class="advantages">
                    <h4>Advantages</h4>
                    <ul>
                        ${algorithm.advantages.map(item =>
        `<li>${item}</li>`
    ).join("")}
                    </ul>
                </div>

                <div class="disadvantages">
                    <h4>Disadvantages</h4>
                    <ul>
                        ${algorithm.disadvantages.map(item =>
        `<li>${item}</li>`
    ).join("")}
                    </ul>
                </div>

                <div class="example-box">
                    <h4>Solved Example</h4>
                    <p>
                        <strong>Processes:</strong>
                        ${algorithm.example.input}
                    </p>
                    <p>
                        <strong>Execution Timeline:</strong>
                        ${algorithm.example.execution}
                    </p>
                    <p>
                        <strong>Waiting Time:</strong>
                        ${algorithm.example.waiting}
                    </p>
                    <p>
                        <strong>Average Waiting Time:</strong>
                        ${algorithm.example.average}
                    </p>
                </div>
                
                <a href="algorithm.html?algorithm=${algorithm.id}"
                   class="primary-btn">

                    Try Simulator &rarr;
                </a>
            </div>

        </details>
        `).join("");
}
// =====================================
// 3. Initialize Learning Page
// =====================================
document.addEventListener(
    "DOMContentLoaded",
    renderLearningAlgorithms);

// Dark and Light Mode
const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;

    if (themeButton) {
        themeButton.textContent = theme === "dark" ? "☀" : "☾";
    }
}

applyTheme(localStorage.getItem("theme") || "dark");

if (themeButton) {
    themeButton.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme
            === "dark" ? "light" : "dark";

        localStorage.setItem("theme", next);
        applyTheme(next);
    });
}