const grid = document.getElementById("number-grid");
const countLabel = document.getElementById("count");
const progressBar = document.getElementById("selection-progress");
const randomButton = document.getElementById("random-button");
const clearButton = document.getElementById("clear-button");
const drawButton = document.getElementById("draw-button");
const soundToggle = document.getElementById("sound-toggle");
const result = document.getElementById("result");
const drawnNumbersContainer = document.getElementById("drawn-numbers");
const resultCount = document.getElementById("result-count");
const matchMessage = document.getElementById("match-message");
const drawStatus = document.getElementById("draw-status");
const drawMachine = document.getElementById("draw-machine");
const machineBall = document.getElementById("machine-ball");

let selected = new Set();
let soundEnabled = true;
let isDrawing = false;
let audioContext;

function playTone(frequency, startTime = 0, duration = 0.12, type = "sine", volume = 0.07) {
  if (!soundEnabled) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioContext ??= new AudioContextClass();
    if (audioContext.state === "suspended") audioContext.resume();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = audioContext.currentTime + startTime;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  } catch (_error) {
    // Sound is optional; the game remains usable if Web Audio is unavailable.
  }
}

function wait(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

function playSelectionSound(isSelected) {
  playTone(isSelected ? 620 : 380, 0, 0.08, "triangle", 0.045);
}

function playDrawSound(index) {
  const notes = [392, 440, 523, 587, 659, 784];
  playTone(notes[index], 0, 0.16, "sine", 0.045);
}

function secureRandomIndex(maximum) {
  if (!Number.isInteger(maximum) || maximum < 1) {
    throw new RangeError("maximum must be a positive integer");
  }

  if (window.crypto?.getRandomValues) {
    const range = 0x100000000;
    const limit = Math.floor(range / maximum) * maximum;
    const value = new Uint32Array(1);

    do {
      window.crypto.getRandomValues(value);
    } while (value[0] >= limit);

    return value[0] % maximum;
  }

  return Math.floor(Math.random() * maximum);
}

function updateSelection() {
  const selectedCount = document.createElement("span");
  selectedCount.textContent = `${selected.size} `;
  const total = document.createElement("span");
  total.textContent = "/ 6";
  countLabel.replaceChildren(selectedCount, total);

  progressBar.style.width = `${(selected.size / 6) * 100}%`;
  drawButton.disabled = selected.size !== 6 || isDrawing;
  randomButton.disabled = isDrawing;
  clearButton.disabled = isDrawing;
  grid.querySelectorAll(".number-button").forEach((button) => {
    const number = Number(button.dataset.number);
    const isSelected = selected.has(number);
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
    button.disabled = isDrawing;
  });
}

function toggleNumber(number) {
  if (isDrawing || !Number.isInteger(number) || number < 1 || number > 49) return;
  if (selected.has(number)) {
    selected.delete(number);
    playSelectionSound(false);
  } else if (selected.size < 6) {
    selected.add(number);
    playSelectionSound(true);
  }
  result.hidden = true;
  updateSelection();
}

function drawNumbers() {
  const pool = Array.from({ length: 49 }, (_, index) => index + 1);
  const drawn = [];
  while (drawn.length < 6) {
    const index = secureRandomIndex(pool.length);
    drawn.push(pool.splice(index, 1)[0]);
  }
  return drawn.sort((a, b) => a - b);
}

function createDrawnBall(number, isMatch, index) {
  const ball = document.createElement("div");
  ball.className = `drawn-ball${isMatch ? " match" : ""}`;
  ball.textContent = String(number);
  ball.setAttribute("aria-label", `${number}${isMatch ? ", Treffer" : ""}`);
  ball.style.setProperty("--ball-index", String(index));
  return ball;
}

function updateOverview(matchCount) {
  document.querySelectorAll("[data-hits]").forEach((row) => {
    const rowHits = Number(row.dataset.hits);
    const isCurrent = rowHits === matchCount || (rowHits === 0 && matchCount < 3);
    row.classList.toggle("current-result", isCurrent);
    row.querySelector(".row-status").textContent = isCurrent ? "Dein Ergebnis" : "—";
  });
}

async function runDraw() {
  if (selected.size !== 6 || isDrawing) return;

  isDrawing = true;
  updateSelection();
  const drawn = drawNumbers();
  const matches = drawn.filter((number) => selected.has(number));
  drawnNumbersContainer.replaceChildren();
  result.hidden = false;
  resultCount.textContent = "Ziehung läuft …";
  matchMessage.textContent = "Die Kugeln werden gemischt. Viel Glück!";
  updateOverview(-1);
  drawStatus.textContent = "Die Kugeln werden gemischt …";
  drawMachine.classList.add("is-drawing");
  machineBall.hidden = true;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });

  await wait(800);
  drawStatus.textContent = "Die Zahlen werden gezogen …";

  for (let index = 0; index < drawn.length; index += 1) {
    const number = drawn[index];
    machineBall.hidden = false;
    machineBall.textContent = String(number);
    machineBall.classList.remove("ball-pop");
    void machineBall.offsetWidth;
    machineBall.classList.add("ball-pop");
    drawnNumbersContainer.appendChild(createDrawnBall(number, matches.includes(number), index));
    playDrawSound(index);
    drawStatus.textContent = `Gezogene Kugel ${index + 1} von 6`;
    await wait(460);
  }

  drawMachine.classList.remove("is-drawing");
  machineBall.hidden = true;
  resultCount.textContent = `${matches.length} ${matches.length === 1 ? "Treffer" : "Treffer"}`;
  updateOverview(matches.length);
  if (matches.length === 0) {
    matchMessage.textContent = "Diesmal kein Treffer. Lust auf eine neue Runde?";
  } else {
    const correctNumbers = [...matches].sort((a, b) => a - b);
    const strong = document.createElement("strong");
    strong.textContent = `${matches.length} richtige ${matches.length === 1 ? "Zahl" : "Zahlen"}`;
    matchMessage.replaceChildren(strong, document.createTextNode(`: ${correctNumbers.join(", ")}`));
  }
  drawStatus.textContent = "Ziehung abgeschlossen";
  isDrawing = false;
  updateSelection();
}

for (let number = 1; number <= 49; number += 1) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "number-button";
  button.textContent = String(number);
  button.dataset.number = String(number);
  button.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-label", `Zahl ${number}`);
  button.addEventListener("click", () => toggleNumber(number));
  grid.appendChild(button);
}

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.setAttribute("aria-label", soundEnabled ? "Ton ausschalten" : "Ton einschalten");
  soundToggle.replaceChildren(document.createTextNode(soundEnabled ? "🔊 Ton an" : "🔇 Ton aus"));
  if (soundEnabled) playTone(660, 0, 0.1, "sine", 0.04);
});

randomButton.addEventListener("click", () => {
  if (isDrawing) return;
  selected = new Set(drawNumbers());
  result.hidden = true;
  updateSelection();
  [440, 554, 659].forEach((frequency, index) => {
    playTone(frequency, index * 0.07, 0.12, "sine", 0.04);
  });
});

clearButton.addEventListener("click", () => {
  if (isDrawing) return;
  selected.clear();
  result.hidden = true;
  updateSelection();
});

drawButton.addEventListener("click", runDraw);
updateSelection();
