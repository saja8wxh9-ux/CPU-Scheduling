
// 1. DOM Elements
const algorithmSelect = document.getElementById("algorithm");
const quantumSection = document.getElementById("quantum-section");
const quantumInput = document.getElementById("quantum");
const processBody = document.getElementById("process-body");
const resultsBody = document.getElementById("results-body");
const ganttChart = document.getElementById("gantt-chart");
const errorMessage = document.getElementById("error-message");
const addButton = document.getElementById("add-process");
const exampleButton = document.getElementById("load-example");
const resetButton = document.getElementById("reset");
const runButton = document.getElementById("run");

// 2. Simulator Settings
const MAX_PROCESSES = 20;
const MAX_TIME = 1000;
const MAX_TOTAL_BURST = 5000;
let processCounter = 0;
const processColors = [
    "#f5bfd0", "#b9d5c3", "#f2d7b6", "#c5b9ed", "#a9cbe8",
    "#e6b6a7", "#a8d9d4", "#e5d69f", "#b9bde8", "#d9a8c4"];

// 3. Error Handling
function showError(message) {
    errorMessage.textContent = message;
}
function clearError() {
    errorMessage.textContent = "";
}

// 4. Clear Previous Results
function clearResults() {
    ganttChart.innerHTML = "";
    resultsBody.innerHTML = "";
    executionSteps = [];
    stepIndex = 0;
    renderSteps();
    const metricIds = [
        "avg-waiting",
        "avg-turnaround",
        "avg-response",
        "cpu-utilization",
        "throughput"];
    metricIds.forEach(id => {
        document.getElementById(id).textContent = "--";
    });
}

// 5. Add Process
function addProcess(arrival = 0, burst = 1, priority = 1) {
    if (processBody.rows.length >= MAX_PROCESSES) {
        showError(
            `A maximum of ${MAX_PROCESSES} processes is allowed.`);
        return;
    }
    processCounter++;
    const row = document.createElement("tr");
    row.dataset.id = `P${processCounter}`;
    row.innerHTML = `
        <td>${row.dataset.id}</td>
        <td>
            <input type="number" class="arrival-input" min="0"
                max="${MAX_TIME}" step="1" value="${arrival}"
                aria-label="${row.dataset.id} arrival time">
        </td>
        <td>
            <input type="number" class="burst-input" min="1"
                max="${MAX_TIME}" step="1" value="${burst}"
                aria-label="${row.dataset.id} burst time">
        </td>
        <td class="priority-cell">
            <input type="number" class="priority-input" min="0"
                max="${MAX_TIME}" step="1" value="${priority}"
                aria-label="${row.dataset.id} priority">
        </td>
        <td>
            <button
                type="button"
                class="remove-process"
                aria-label="Remove ${row.dataset.id}">
                Remove
            </button>
        </td>   `;
    row.querySelector(".remove-process")
        .addEventListener("click", () => {
            if (processBody.rows.length <= 1) {
                showError("At least one process is required.");
                return;
            }
            row.remove();
            clearError();
            clearResults();
        });
    processBody.appendChild(row);
    updateAlgorithmFields();
    clearError();
    clearResults();
}

// 6. Update Algorithm Fields
function updateAlgorithmFields() {
    const algorithm = algorithmSelect.value;
    quantumSection.hidden = algorithm !== "rr";
    const isPriority =
        algorithm === "priority-np" ||
        algorithm === "priority-p";
    const priorityHeader = document.querySelector(
        "#process-table thead th:nth-child(4)"
    );
    priorityHeader.hidden = !isPriority;
    document.querySelectorAll(".priority-cell")
        .forEach(cell => {
            cell.hidden = !isPriority;
        });
}

// 7. Read Numeric Input
function readNumber(input, label, minimum, maximum) {
    if (input.value.trim() === "") {
        throw new Error(`${label} cannot be empty.`);
    }
    const value = Number(input.value);
    if (
        !Number.isSafeInteger(value) ||
        value < minimum ||
        value > maximum
    ) {
        throw new Error(
            `${label} must be an integer between ` +
            `${minimum} and ${maximum}.`);
    }
    return value;
}

// 8. Read Process Data
function getProcesses() {
    const rows = Array.from(processBody.rows);
    if (rows.length === 0) {
        throw new Error("Please add at least one process.");
    }
    const isPriority =
        algorithmSelect.value === "priority-np" ||
        algorithmSelect.value === "priority-p";
    const processes = rows.map(row => {
        const id = row.dataset.id;
        const arrival = readNumber(
            row.querySelector(".arrival-input"),
            `${id} Arrival Time`,
            0,
            MAX_TIME
        );
        const burst = readNumber(
            row.querySelector(".burst-input"),
            `${id} Burst Time`,
            1,
            MAX_TIME
        );
        const priority = isPriority
            ? readNumber(
                row.querySelector(".priority-input"),
                `${id} Priority`,
                0,
                MAX_TIME
            )
            : validPriority(row.querySelector(".priority-input"));
        return {
            id: id,
            arrival: arrival,
            burst: burst,
            priority: priority
        };
    });
    const totalBurst = processes.reduce(
        (sum, process) => sum + process.burst,
        0);
    if (totalBurst > MAX_TOTAL_BURST) {
        throw new Error(
            `Total burst time cannot exceed ${MAX_TOTAL_BURST}.`);
    }
    return processes;
}

// 9. Load Example
function loadExample() {
    processBody.innerHTML = "";
    processCounter = 0;
    const examples = {
        fcfs: [[0, 5, 1], [1, 3, 1], [2, 2, 1]],
        sjf: [[0, 5, 1], [0, 3, 1], [0, 2, 1]],
        srtf: [[0, 7, 1], [2, 3, 1], [3, 1, 1]],
        rr: [[0, 5, 1], [0, 3, 1], [0, 2, 1]],
        "priority-np": [[0, 4, 3], [0, 3, 1], [0, 2, 2]],
        "priority-p": [[0, 6, 3], [2, 3, 1], [3, 2, 2]]
    };
    const selected = examples[algorithmSelect.value];
    selected.forEach(process => {
        addProcess(process[0], process[1], process[2]);
    });
    if (algorithmSelect.value === "rr") {
        quantumInput.value = 2;
    }
    clearError();
    clearResults();
}

// 10. Reset Simulator
function resetSimulator() {
    processBody.innerHTML = "";
    processCounter = 0;
    quantumInput.value = 3;
    addProcess();
    addProcess();
    addProcess();
    clearError();
    clearResults();
    try {
        sessionStorage.removeItem("cpuSchedulingData");
    } catch (error) {
        console.warn("Session storage is unavailable.");
    }
}

// 11. Generate Process Colors
function createColorMap(processes) {
    const colors = {};
    processes.forEach((process, index) => {
        colors[process.id] =
            processColors[index % processColors.length];
    });
    colors.Idle = "#94a3b8";
    return colors;
}

// 12. Render Gantt Chart
function renderGantt(gantt, processes) {
    ganttChart.innerHTML = "";
    const colors = createColorMap(processes);
    const fragment = document.createDocumentFragment();
    gantt.forEach((segment, index) => {
        const duration = segment.end - segment.start;
        const block = document.createElement("div");
        block.className = "gantt-block";
        block.style.width =
            `${Math.max(duration * 45, 45)}px`;
        const bar = document.createElement("div");
        bar.className = "gantt-bar";
        bar.style.backgroundColor = colors[segment.id];
        bar.textContent = segment.id;
        bar.title =
            `${segment.id}: ${segment.start} - ${segment.end}`;
        const startTime = document.createElement("span");
        startTime.className = "gantt-time";
        startTime.textContent = segment.start;
        block.appendChild(bar);
        block.appendChild(startTime);
        if (index === gantt.length - 1) {
            const endTime = document.createElement("span");
            endTime.className = "gantt-end";
            endTime.textContent = segment.end;
            block.appendChild(endTime);
        }
        fragment.appendChild(block);
    });
    ganttChart.appendChild(fragment);
}

// 13. Render Scheduling Results
function renderResults(results) {
    resultsBody.innerHTML = "";
    results.forEach(process => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${process.id}</td>
            <td>${process.completion}</td>
            <td>${process.waiting}</td>
            <td>${process.turnaround}</td>
            <td>${process.response}</td>
        `;
        resultsBody.appendChild(row);
    });
}

// 14. Render Performance Metrics
function renderMetrics(data) {
    document.getElementById("avg-waiting")
        .textContent = data.averageWaiting.toFixed(2);
    document.getElementById("avg-turnaround")
        .textContent = data.averageTurnaround.toFixed(2);
    document.getElementById("avg-response")
        .textContent = data.averageResponse.toFixed(2);
    document.getElementById("cpu-utilization")
        .textContent = `${data.cpuUtilization.toFixed(2)}%`;
    document.getElementById("throughput")
        .textContent = data.throughput.toFixed(3);
}

// 15. Save Data for Comparison
function saveSimulation(processes, quantum) {
    const data = {
        algorithm: algorithmSelect.value,
        processes: processes,
        quantum: quantum
    };
    try {
        sessionStorage.setItem(
            "cpuSchedulingData",
            JSON.stringify(data)
        );
    } catch (error) {
        console.warn("Session storage is unavailable.");
    }
}

// 16. Run Simulation
function runSimulation() {
    clearError();
    clearResults();
    try {
        const processes = getProcesses();
        const algorithm = algorithmSelect.value;
        const quantum = algorithm === "rr"
            ? readNumber(quantumInput, "Time Quantum", 1, MAX_TIME)
            : 3;
        const data = runAlgorithm(
            algorithm,
            processes,
            quantum
        );
        renderGantt(data.gantt, processes);
        renderResults(data.results);
        renderMetrics(data);
        buildSteps(data.gantt, processes);
        saveSimulation(processes, quantum);
    } catch (error) {
        clearResults();
        showError(error.message);
    }
}

// 17. Read Algorithm from URL
function loadSelectedAlgorithm() {
    const parameters = new URLSearchParams(
        window.location.search
    );
    const selected = parameters.get("algorithm");
    const validAlgorithms = [
        "fcfs",
        "sjf",
        "srtf",
        "rr",
        "priority-np",
        "priority-p"
    ];
    if (validAlgorithms.includes(selected)) {
        algorithmSelect.value = selected;
    }
}

// 18. Event Listeners
addButton.addEventListener("click", () => {
    addProcess();
});
exampleButton.addEventListener("click", loadExample);
resetButton.addEventListener("click", resetSimulator);
runButton.addEventListener("click", runSimulation);
algorithmSelect.addEventListener("change", () => {
    updateAlgorithmFields();
    renderOverview();
    clearError();
    clearResults();
});
processBody.addEventListener("input", () => {
    clearError();
    clearResults();
});
quantumInput.addEventListener("input", () => {
    clearError();
    clearResults();
});

// 19. Algorithm Overview
function renderOverview() {
    const info = algorithmContent.find(
        item => item.id === algorithmSelect.value
    );
    if (!info) return;
    document.getElementById("algorithm-type").textContent = info.type;
    document.getElementById("algorithm-name").textContent = info.fullName;
    document.getElementById("algorithm-description").textContent = info.definition;
    const rules = document.getElementById("algorithm-rules");
    rules.replaceChildren();
    info.rules.forEach(rule => {
        const li = document.createElement("li");
        li.textContent = rule;
        rules.appendChild(li);
    });
}

// 20. Execution Steps
let executionSteps = [];
let stepIndex = 0;
const stepsBox = document.getElementById("execution-steps");
const previousStep = document.getElementById("previous-step");
const nextStep = document.getElementById("next-step");
const showAllSteps = document.getElementById("show-all-steps");
function buildSteps(gantt, processes) {
    const remaining = Object.fromEntries(
        processes.map(p => [p.id, p.burst])
    );
    executionSteps = gantt.map(({ id, start, end }) => {
        if (id === "Idle") {
            return `Time ${start}–${end}: CPU is idle.`;
        }
        remaining[id] -= end - start;
        return `Time ${start}–${end}: ${id} runs for ${end - start} units. ` +
            (remaining[id] === 0
                ? "Process completed."
                : `Remaining burst: ${remaining[id]}.`);
    });
    stepIndex = 0;
    renderSteps();
}
function renderSteps(all = false) {
    stepsBox.replaceChildren();
    const count = executionSteps.length;
    const entries = all
        ? executionSteps
        : executionSteps.slice(stepIndex, stepIndex + 1);
    if (!count) {
        entries.push("Run the simulation to display execution steps.");
    }
    entries.forEach((message, index) => {
        const p = document.createElement("p");
        p.className = count ? "execution-step" : "empty-message";
        p.textContent = count
            ? `Step ${(all ? index : stepIndex) + 1}: ${message}`
            : message;
        stepsBox.appendChild(p);
    });
    document.getElementById("step-counter").textContent = count
        ? (all ? `All ${count} steps` : `${stepIndex + 1} / ${count}`)
        : "0 / 0";

    previousStep.disabled = !count || (!all && stepIndex === 0);
    nextStep.disabled = !count || (!all && stepIndex === count - 1);
    showAllSteps.disabled = !count;
}
previousStep.addEventListener("click", () => {
    stepIndex = Math.max(0, stepIndex - 1);
    renderSteps();
});
nextStep.addEventListener("click", () => {
    stepIndex = Math.min(executionSteps.length - 1, stepIndex + 1);
    renderSteps();
});
showAllSteps.addEventListener("click", () => renderSteps(true));

// Preserve valid hidden priorities for comparison.
function validPriority(input) {
    const value = Number(input.value);
    return input.value.trim() && Number.isSafeInteger(value) &&
        value >= 0 && value <= MAX_TIME ? value : 1;
}

// 21. Initialize Simulator
loadSelectedAlgorithm();
renderOverview();
updateAlgorithmFields();
loadExample();