const wordList = ["computer", "programming"];
const hindiDictionary = {
  "computer": "कम्प्यूटर",
  "programming": "प्रोग्रामिंग"
};

let selectedWord = "";
let guessedLetters = [];
let attempts = 6;

const wordDisplay = document.getElementById("word-display");
const attemptsDisplay = document.getElementById("attempts");
const guessedLettersDisplay = document.getElementById("guessed-letters");
const message = document.getElementById("message");
const englishWord = document.getElementById("english-word");
const hindiWord = document.getElementById("hindi-word");

function chooseWord() {
  selectedWord = wordList[Math.floor(Math.random() * wordList.length)];
}

function displayWord() {
  let display = "";
  for (let letter of selectedWord) {
    display += guessedLetters.includes(letter) ? letter + " " : "_ ";
  }
  wordDisplay.textContent = display.trim();
}

function resetGame() {
  chooseWord();
  guessedLetters = [];
  attempts = 6;
  message.textContent = "";
  englishWord.textContent = "";
  hindiWord.textContent = "";
  attemptsDisplay.textContent = attempts;
  guessedLettersDisplay.textContent = "";
  displayWord();
}

document.getElementById("guess-btn").addEventListener("click", () => {
  const input = document.getElementById("guess-input");
  const guess = input.value.toLowerCase();
  input.value = "";

  if (!guess.match(/[a-z]/) || guess.length !== 1) {
    alert("Please enter a single letter!");
    return;
  }

  if (guessedLetters.includes(guess)) {
    message.textContent = "You already guessed that!";
    return;
  }

  guessedLetters.push(guess);
  guessedLettersDisplay.textContent = guessedLetters.join(", ");

  if (selectedWord.includes(guess)) {
    message.textContent = "✅ Correct guess!";
  } else {
    message.textContent = "❌ Wrong guess!";
    attempts--;
  }

  attemptsDisplay.textContent = attempts;
  displayWord();

  if (selectedWord.split("").every(l => guessedLetters.includes(l))) {
    message.textContent = `🎉 You won! Word: ${selectedWord}`;
    englishWord.textContent = selectedWord;
    hindiWord.textContent = hindiDictionary[selectedWord] || "Not found";
    
  }

  if (attempts === 0) {
    message.textContent = `😢 Game over! Word was: ${selectedWord}`;
    englishWord.textContent = selectedWord;
    hindiWord.textContent = hindiDictionary[selectedWord] || "Not found";
  }
});

document.getElementById("reset-btn").addEventListener("click", resetGame);

resetGame();
