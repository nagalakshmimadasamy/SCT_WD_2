let startTime = 0;
let elapsed = 0;
let timer = null;
let running = false;
let laps = [];

const timeDisplay = document.getElementById("time");
const statusText = document.getElementById("status");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapList = document.getElementById("lapList");
const clearLapsBtn = document.getElementById("clearLapsBtn");

function format(ms) {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor(ms / 60000) % 60;
  const s = Math.floor(ms / 1000) % 60;
  const msPart = ms % 1000;

  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}.${String(msPart).padStart(3,"0")}`;
}

function update() {
  const now = Date.now();
  elapsed = now - startTime;
  timeDisplay.textContent = format(elapsed);
}

startBtn.onclick = () => {
  startTime = Date.now() - elapsed;
  timer = setInterval(update, 10);
  running = true;

  startBtn.disabled = true;
  pauseBtn.disabled = false;
  lapBtn.disabled = false;
  resetBtn.disabled = false;

  statusText.textContent = "Running";
};

pauseBtn.onclick = () => {
  clearInterval(timer);
  running = false;

  startBtn.disabled = false;
  pauseBtn.disabled = true;

  statusText.textContent = "Paused";
};

resetBtn.onclick = () => {
  clearInterval(timer);
  elapsed = 0;
  laps = [];

  timeDisplay.textContent = "00:00:00.000";
  lapList.innerHTML = `<li class="empty">No laps recorded</li>`;

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;
  resetBtn.disabled = true;
  clearLapsBtn.disabled = true;

  statusText.textContent = "Stopped";
};

lapBtn.onclick = () => {
  if (!running) return;

  laps.push(elapsed);
  lapList.innerHTML = "";

  laps.forEach((lap, i) => {
    const li = document.createElement("li");
    li.textContent = `Lap ${i + 1} — ${format(lap)}`;
    lapList.prepend(li);
  });

  clearLapsBtn.disabled = false;
};

clearLapsBtn.onclick = () => {
  laps = [];
  lapList.innerHTML = `<li class="empty">No laps recorded</li>`;
  clearLapsBtn.disabled = true;
};
