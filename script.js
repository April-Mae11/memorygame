const gameContainer = document.querySelector(".game-container");
const restartButton = document.getElementById("restart");
const statusText = document.querySelector(".status");

const symbols = ["🍎", "🍌", "🍇", "🍒", "🍋", "🍓", "🥝", "🍉"];
let cards = [...symbols, ...symbols];
let flippedCards = [];
let matchedPairs = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function createBoard() {
  gameContainer.innerHTML = "";
  shuffle(cards).forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `<span>${symbol}</span>`;
    card.addEventListener("click", () => flipCard(card, symbol));
    gameContainer.appendChild(card);
  });
  matchedPairs = 0;
  statusText.textContent = "Flip the cards to find all matching pairs!";
}

function flipCard(card, symbol) {
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;
  card.classList.add("flipped");
  flippedCards.push({ card, symbol });

  if (flippedCards.length === 2) {
    const [first, second] = flippedCards;
    if (first.symbol === second.symbol) {
      first.card.classList.add("matched");
      second.card.classList.add("matched");
      matchedPairs++;
      if (matchedPairs === symbols.length) {
        statusText.textContent = "🎉 You matched all pairs!";
      }
    } else {
      setTimeout(() => {
        first.card.classList.remove("flipped");
        second.card.classList.remove("flipped");
      }, 800);
    }
    flippedCards = [];
  }
}

restartButton.addEventListener("click", createBoard);
createBoard();
