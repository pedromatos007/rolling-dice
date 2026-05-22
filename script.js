const rollButtonEl = document.getElementById("roll-button");
const resetButtonEl = document.getElementById("reset-button");
const diceEl = document.getElementById("dice");
const rollHistoryEl = document.getElementById("roll-history");
const rollCountEl = document.getElementById("roll-count");

let rollHistory = [];

function rollDice() {
  const rollResult = Math.floor(Math.random() * 6) + 1;

  renderDiceFace(diceEl, rollResult);
  rollHistory.push(rollResult);
  updateRollHistory();
}

function updateRollHistory() {
  rollHistoryEl.innerHTML = "";
  rollCountEl.textContent = `${rollHistory.length} ${
    rollHistory.length === 1 ? "roll" : "rolls"
  }`;

  for (let i = 0; i < rollHistory.length; i++) {
    const listItem = document.createElement("li");
    const historyDice = document.createElement("span");

    listItem.className = i === rollHistory.length - 1 ? "new-roll" : "";
    listItem.textContent = `Roll ${i + 1}`;
    historyDice.className = "mini-dice";

    renderDiceFace(historyDice, rollHistory[i]);
    listItem.appendChild(historyDice);
    rollHistoryEl.appendChild(listItem);
  }
}

function renderDiceFace(element, rollResult) {
  const pipPositions = {
    1: ["center"],
    2: ["top-left", "bottom-right"],
    3: ["top-left", "center", "bottom-right"],
    4: ["top-left", "top-right", "bottom-left", "bottom-right"],
    5: ["top-left", "top-right", "center", "bottom-left", "bottom-right"],
    6: [
      "top-left",
      "top-right",
      "middle-left",
      "middle-right",
      "bottom-left",
      "bottom-right",
    ],
  };

  element.innerHTML = "";
  element.setAttribute("aria-label", `Dice showing ${rollResult}`);

  pipPositions[rollResult].forEach((position) => {
    const pip = document.createElement("span");
    pip.className = `pip ${position}`;
    element.appendChild(pip);
  });
}

function resetHistory() {
  rollHistory = [];
  rollHistoryEl.classList.add("clearing");

  setTimeout(() => {
    rollHistoryEl.classList.remove("clearing");
    updateRollHistory();
  }, 220);
}

rollButtonEl.addEventListener("click", () => {
  rollButtonEl.disabled = true;
  diceEl.classList.add("roll-animation");

  setTimeout(() => {
    diceEl.classList.remove("roll-animation");
    rollDice();
    rollButtonEl.disabled = false;
  }, 1000);
});

resetButtonEl.addEventListener("click", resetHistory);
