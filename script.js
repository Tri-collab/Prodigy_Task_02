
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const centisecondsElement = document.getElementById("centiseconds");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");

const statusText = document.getElementById("statusText");
const statusDot = document.getElementById("statusDot");
const lapList = document.getElementById("lapList");
const lapCount = document.getElementById("lapCount");

// Stopwatch variables
let startTime = 0;
let elapsedTime = 0;
let previousLapTime = 0;
let animationId = null;
let isRunning = false;
let lapNumber = 0;

// Format time into HH:MM:SS.CS
function formatTime(time) {
    const totalCentiseconds = Math.floor(time / 10);

    const hours = Math.floor(totalCentiseconds / 360000);
    const minutes = Math.floor((totalCentiseconds % 360000) / 6000);
    const seconds = Math.floor((totalCentiseconds % 6000) / 100);
    const centiseconds = totalCentiseconds % 100;

    return {
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
        centiseconds: String(centiseconds).padStart(2, "0")
    };
}

// Update timer display
function updateDisplay(time) {
    const formatted = formatTime(time);

    hoursElement.textContent = formatted.hours;
    minutesElement.textContent = formatted.minutes;
    secondsElement.textContent = formatted.seconds;
    centisecondsElement.textContent = formatted.centiseconds;
}

// Animation loop
function updateTimer() {
    elapsedTime = performance.now() - startTime;

    updateDisplay(elapsedTime);

    if (isRunning) {
        animationId = requestAnimationFrame(updateTimer);
    }
}

// Start stopwatch
startBtn.addEventListener("click", () => {
    if (isRunning) return;

    startTime = performance.now() - elapsedTime;
    isRunning = true;

    statusText.textContent = "STOPWATCH RUNNING";
    statusDot.classList.add("running");

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
    resetBtn.disabled = false;

    animationId = requestAnimationFrame(updateTimer);
});

// Pause stopwatch
pauseBtn.addEventListener("click", () => {
    if (!isRunning) return;

    elapsedTime = performance.now() - startTime;
    isRunning = false;

    cancelAnimationFrame(animationId);

    updateDisplay(elapsedTime);

    statusText.textContent = "STOPWATCH PAUSED";
    statusDot.classList.remove("running");

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
});

// Lap recording
lapBtn.addEventListener("click", () => {
    if (!isRunning) return;

    const currentTime = performance.now() - startTime;
    const lapTime = currentTime - previousLapTime;

    lapNumber++;

    const lapFormatted = formatTime(lapTime);
    const totalFormatted = formatTime(currentTime);

    const lapTimeText =
        `${lapFormatted.hours}:${lapFormatted.minutes}:${lapFormatted.seconds}.${lapFormatted.centiseconds}`;

    const totalTimeText =
        `${totalFormatted.hours}:${totalFormatted.minutes}:${totalFormatted.seconds}.${totalFormatted.centiseconds}`;

    const row = document.createElement("div");
    row.className = "lap-row";

    const number = document.createElement("span");
    number.className = "lap-number";
    number.textContent = `Lap ${lapNumber}`;

    const lap = document.createElement("span");
    lap.className = "lap-time";
    lap.textContent = lapTimeText;

    const total = document.createElement("span");
    total.className = "total-time";
    total.textContent = totalTimeText;

    row.append(number, lap, total);

    if (lapNumber === 1) {
        lapList.innerHTML = "";
    }

    lapList.prepend(row);

    previousLapTime = currentTime;
    lapCount.textContent = `${lapNumber} LAPS`;
});

// Reset stopwatch
resetBtn.addEventListener("click", () => {
    isRunning = false;

    cancelAnimationFrame(animationId);

    startTime = 0;
    elapsedTime = 0;
    previousLapTime = 0;
    lapNumber = 0;

    updateDisplay(0);

    lapList.innerHTML = `
        <div class="empty-state">
            <span>◷</span>
            <p>No laps recorded yet.</p>
            <small>Start the stopwatch and record your first lap.</small>
        </div>
    `;

    lapCount.textContent = "0 LAPS";
    statusText.textContent = "READY TO START";
    statusDot.classList.remove("running");

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    resetBtn.disabled = true;
});
