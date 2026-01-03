let board = document.getElementById("game-board");
let restartBtn = document.getElementById("restart");
let matchCountEl = document.getElementById("match-count");

let icons = ["🦄", "🐶", "🐯", "🐵", "🐮", "🐷", "🐻", "🦣"];

let lockBoard = false;
let firstCard = null;
let secondCard = null;
let matchCount = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createBoard() {
  let pairs = [...icons, ...icons];
  shuffle(pairs);
  board.innerHTML = "";
  matchCount = 0;
  updateMatchCount();

  pairs.forEach((icon) => {
    let card = document.createElement("div");
    card.className = "card";
    card.dataset.icon = icon;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">${icon}</div>
        <div class="card-back"><b>?</b></div>
      </div>
    `;

    let inner = card.querySelector(".card-inner");
    inner.addEventListener("click", () => handleFlip(card));

    board.appendChild(card);
  });
}

function handleFlip(card) {
  if (lockBoard || card === firstCard || card.classList.contains("matched"))
    return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkMatch();
}

function checkMatch() {
  let isMatch = firstCard.dataset.icon === secondCard.dataset.icon;

  if (isMatch) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    matchCount++;
    updateMatchCount();

    if (matchCount === icons.length) {
      showWinMessage();
    }

    resetSelections();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetSelections();
    }, 500);
  }
}

function resetSelections() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function updateMatchCount() {
  matchCountEl.textContent = `Matches: ${matchCount} / 8`;
}

restartBtn.addEventListener("click", () => {
  resetSelections();
  createBoard();
});

function showWinMessage() {
  let winMsg = document.createElement("div");
  winMsg.textContent = "🎉 You Won! 🎉";
  winMsg.className = "win-message";
  document.body.appendChild(winMsg);

  setTimeout(() => winMsg.remove(), 3200);
}

createBoard();
