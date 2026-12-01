// =====================================
// 1. Prepare Processes
// =====================================
function prepareProcesses(processes) {
    return processes.map((process, index) => ({
        ...process,
        index: index,
        remaining: process.burst,
        start: null,
        completion: 0
    }));
}
// =====================================
// 2. Add Gantt Chart Segment
// =====================================
function addSegment(gantt, id, start, end, merge = true) {
    if (end <= start) return;
    const last = gantt[gantt.length - 1];
    if (merge && last &&
        last.id === id &&
        last.end === start) {
        last.end = end;
    } else {
        gantt.push({
            id: id,
            start: start,
            end: end
        });
    }
}
// =====================================
// 3. Tie Breaking
// =====================================
function arrivalOrder(a, b) {
    return a.arrival - b.arrival ||
        a.index - b.index;
}
// =====================================
// 4. Non-Preemptive Scheduling
// =====================================
function nonPreemptive(processes, compare) {
    const jobs = prepareProcesses(processes);
    const gantt = [];
    let time = 0;
    let completed = 0;
    while (completed < jobs.length) {
        const ready = jobs.filter(p =>
            p.arrival <= time &&
            p.remaining > 0);
        if (ready.length === 0) {
            const nextArrival = Math.min(
                ...jobs
                    .filter(p => p.remaining > 0)
                    .map(p => p.arrival));
            addSegment(gantt, "Idle", time, nextArrival);
            time = nextArrival;
            continue;
        }
        ready.sort(compare);
        const current = ready[0];
        current.start = time;
        addSegment(
            gantt,
            current.id,
            time,
            time + current.burst);
        time += current.burst;
        current.remaining = 0;
        current.completion = time;
        completed++;
    }
    return calculateResults(jobs, gantt);
}
// =====================================
// 5. FCFS
// =====================================
function fcfs(processes) {
    return nonPreemptive(
        processes,
        arrivalOrder);
}
// =====================================
// 6. SJF
// =====================================
function sjf(processes) {
    return nonPreemptive(
        processes,
        (a, b) =>
            a.burst - b.burst ||
            arrivalOrder(a, b));
}
// =====================================
// 7. Non-Preemptive Priority
// =====================================
function priorityNonPreemptive(processes) {
    return nonPreemptive(
        processes,
        (a, b) =>
            a.priority - b.priority ||
            arrivalOrder(a, b));
}
// =====================================
// 8. Preemptive Scheduling
// =====================================
function preemptive(processes, getValue) {
    const jobs = prepareProcesses(processes);
    const gantt = [];
    let time = 0;
    let completed = 0;
    let current = null;
    while (completed < jobs.length) {
        const ready = jobs.filter(p =>
            p.arrival <= time &&
            p.remaining > 0);
        if (ready.length === 0) {
            const nextArrival = Math.min(
                ...jobs
                    .filter(p => p.remaining > 0)
                    .map(p => p.arrival));
            addSegment(gantt, "Idle", time, nextArrival);
            time = nextArrival;
            current = null;
            continue;
        }
        ready.sort((a, b) =>
            getValue(a) - getValue(b) ||
            arrivalOrder(a, b));
        let selected = ready[0];
        // Keep the running process when values are equal
        if (
            current &&
            current.remaining > 0 &&
            getValue(current) === getValue(selected)
        ) {
            selected = current;
        }
        current = selected;
        if (current.start === null) {
            current.start = time;
        }
        // Find the next arrival event
        const nextArrival = Math.min(
            Infinity,
            ...jobs
                .filter(p => p.arrival > time)
                .map(p => p.arrival));
        const duration = Math.min(
            current.remaining,
            nextArrival - time);
        addSegment(
            gantt,
            current.id,
            time,
            time + duration);
        current.remaining -= duration;
        time += duration;
        if (current.remaining === 0) {

            current.completion = time;

            completed++;
            current = null;
        }
    }
    return calculateResults(jobs, gantt);
}
// =====================================
// 9. SRTF
// =====================================
function srtf(processes) {
    return preemptive(
        processes,
        p => p.remaining);
}
// =====================================
// 10. Preemptive Priority
// =====================================
function priorityPreemptive(processes) {
    return preemptive(
        processes,
        p => p.priority);
}
// =====================================
// 11. Round Robin
// =====================================
function roundRobin(processes, quantum = 3) {
    if (!Number.isSafeInteger(quantum) || quantum <= 0) {
        throw new Error(
            "Time quantum must be a positive integer."
        );
    }
    const jobs = prepareProcesses(processes)
        .sort(arrivalOrder);
    const gantt = [];
    const queue = [];
    let time = 0;
    let next = 0;
    let completed = 0;
    function enqueueArrivals() {
        while (
            next < jobs.length &&
            jobs[next].arrival <= time
        ) {
            queue.push(jobs[next]);
            next++;
        }
    }
    while (completed < jobs.length) {
        enqueueArrivals();
        if (queue.length === 0) {
            const nextArrival = jobs[next].arrival;
            addSegment(gantt, "Idle", time, nextArrival);
            time = nextArrival;
            enqueueArrivals();
        }
        const current = queue.shift();
        if (current.start === null) {
            current.start = time;
        }
        const duration = Math.min(
            quantum,
            current.remaining);
        addSegment(
            gantt,
            current.id,
            time,
            time + duration,
            false);
        time += duration;
        current.remaining -= duration;
        // Add new arrivals before requeuing
        enqueueArrivals();
        if (current.remaining > 0) {
            queue.push(current);
        } else {
            current.completion = time;
            completed++;
        }
    }
    return calculateResults(jobs, gantt);
}
// =====================================
// 12. Calculate Scheduling Results
// =====================================
function calculateResults(jobs, gantt) {
    const results = jobs
        .slice()
        .sort((a, b) => a.index - b.index)
        .map(p => {
            const turnaround =
                p.completion - p.arrival;
            const waiting =
                turnaround - p.burst;
            const response =
                p.start - p.arrival;
            return {
                id: p.id,
                arrival: p.arrival,
                burst: p.burst,
                priority: p.priority,
                completion: p.completion,
                turnaround: turnaround,
                waiting: waiting,
                response: response
            };
        });
    const count = results.length;
    const totalWaiting = results.reduce(
        (sum, p) => sum + p.waiting, 0
    );
    const totalTurnaround = results.reduce(
        (sum, p) => sum + p.turnaround, 0
    );
    const totalResponse = results.reduce(
        (sum, p) => sum + p.response, 0
    );
    const busyTime = results.reduce(
        (sum, p) => sum + p.burst, 0
    );
    const totalTime = Math.max(
        0,
        ...results.map(p => p.completion)
    );
    return {
        results: results,
        gantt: gantt,
        averageWaiting:
            count ? totalWaiting / count : 0,
        averageTurnaround:
            count ? totalTurnaround / count : 0,
        averageResponse:
            count ? totalResponse / count : 0,
        cpuUtilization:
            totalTime ? (busyTime / totalTime) * 100 : 0,
        throughput:
            totalTime ? count / totalTime : 0,
        totalTime: totalTime,
        busyTime: busyTime,
        idleTime: totalTime - busyTime
    };
}
// =====================================
// 13. Validate Process Data
// =====================================
function validateProcesses(processes) {
    if (!Array.isArray(processes) ||
        processes.length === 0) {
        throw new Error(
            "Please add at least one process."
        );
    }
    const ids = new Set();
    for (const p of processes) {
        if (
            typeof p.id !== "string" ||
            !p.id.trim() ||
            p.id === "Idle" ||
            ids.has(p.id)
        ) {
            throw new Error(
                "Process IDs must be valid and unique."
            );
        }
        ids.add(p.id);
        if (
            !Number.isSafeInteger(p.arrival) ||
            p.arrival < 0
        ) {
            throw new Error(
                "Arrival time must be a non-negative integer."
            );
        }
        if (
            !Number.isSafeInteger(p.burst) ||
            p.burst <= 0
        ) {
            throw new Error(
                "Burst time must be a positive integer."
            );
        }
        if (
            !Number.isSafeInteger(p.priority) ||
            p.priority < 0
        ) {
            throw new Error(
                "Priority must be a non-negative integer."
            );
        }
    }
    const maximumArrival = Math.max(
        ...processes.map(p => p.arrival));
    const totalBurst = processes.reduce(
        (sum, p) => sum + p.burst, 0);
    if (!Number.isSafeInteger(maximumArrival + totalBurst)) {
        throw new Error(
            "The total execution time is too large."
        );
    }
}
// =====================================
// 14. Run Selected Algorithm
// =====================================
function runAlgorithm(algorithm, processes, quantum = 3) {
    validateProcesses(processes);
    switch (algorithm) {
        case "fcfs":
            return fcfs(processes);

        case "sjf":
            return sjf(processes);

        case "srtf":
            return srtf(processes);

        case "rr":
            return roundRobin(processes, quantum);

        case "priority-np":
            return priorityNonPreemptive(processes);

        case "priority-p":
            return priorityPreemptive(processes);

        default:
            throw new Error(
                "Invalid scheduling algorithm."
            );
    }
}