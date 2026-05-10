const landingPage = document.getElementById("landingPage");
const roomPage = document.getElementById("roomPage");

const timerDisplay = document.getElementById("timer");
const quoteText = document.getElementById("quote");
const noteInput = document.getElementById("noteInput");
const notesList = document.getElementById("notesList");

const xpText = document.getElementById("xp");
const levelText = document.getElementById("level");
const xpFill = document.getElementById("xpFill");
const achievementText = document.getElementById("achievement");

const musicName = document.getElementById("musicName");
const miniSong = document.getElementById("miniSong");
const audioPlayer = document.getElementById("audioPlayer");
audioPlayer.volume = 0.5;

let selectedMinutes = 25;
let time = selectedMinutes * 60;
let timerInterval = null;

let xp = Number(localStorage.getItem("cozyXP")) || 0;
let level = Number(localStorage.getItem("cozyLevel")) || 1;
let completedSessions = Number(localStorage.getItem("cozySessions")) || 0;

const sounds = {
  lofi: {
    name: "Lo-fi Focus",
    src: "assets/sounds/lofi.mp3"
  },
  rain: {
    name: "Rain Ambience",
    src: "assets/sounds/rain.mp3"
  },
  cafe: {
    name: "Cafe Background",
    src: "assets/sounds/cafe.mp3"
  },
  fireplace: {
    name: "Fireplace Calm",
    src: "assets/sounds/fireplace.mp3"
  }
};

const quotes = [
  "Small progress is still progress.",
  "You are doing better than you think.",
  "Focus on one tiny step at a time.",
  "Your future self will thank you.",
  "Rest is part of productivity.",
  "A calm mind creates better ideas.",
  "Stay soft, but keep going.",
  "You do not need to rush to grow.",
  "One focused session can change your whole mood.",
  "Breathe. Start small. Continue gently."
];

function enterRoom() {
  landingPage.classList.add("hidden");
  roomPage.classList.remove("hidden");
}

function updateTimer() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  timerDisplay.textContent =
    `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function setMode(minutes) {
  selectedMinutes = minutes;
  resetTimer();
}

const pixelCat = document.getElementById("pixelCat");

function setCatMood(mood) {

  if (mood === "sleep") {

    pixelCat.src = "assets/images/catsleep.gif";

  } else if (mood === "excited") {

    pixelCat.src = "assets/images/catexcited.gif";

  } else {

    pixelCat.src = "assets/images/catblink.gif";

  }

}

function startTimer() {

  setCatMood("excited");

  if (timerInterval !== null) return;

  timerInterval = setInterval(() => {

    if (time > 0) {

  time--;

  if (time % 60 === 0) {
    addXP(5);
  }

  updateTimer();

}
     else {

      completeSession();
      resetTimer();

    }

  }, 1000);

}

function pauseTimer() {

  setCatMood("sleep");

  clearInterval(timerInterval);
  timerInterval = null;

}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;

  setCatMood("blink");

  time = selectedMinutes * 60;
  updateTimer();
}


function completeSession() {
  completedSessions++;
  localStorage.setItem("cozySessions", completedSessions);

  if (selectedMinutes === 25) {
    alert("Focus session complete! +25 XP ⭐");
    addXP(25);
  } else {
    alert("Break complete! +10 XP 🌙");
    addXP(10);
  }

  updateAchievement();
}

function addXP(amount) {
  xp += amount;

  if (xp >= 100) {
    xp -= 100;
    level++;
    alert("You leveled up! 🌟");
  }

  saveProgress();
  updateProgress();
}

function saveProgress() {
  localStorage.setItem("cozyXP", xp);
  localStorage.setItem("cozyLevel", level);
}

function updateProgress() {
  xpText.textContent = xp;
  levelText.textContent = level;
  xpFill.style.width = xp + "%";
  updateAchievement();
}

function updateAchievement() {
  if (completedSessions >= 10) {
    achievementText.textContent = "achievement: focus legend 🌟";
  } else if (completedSessions >= 5) {
    achievementText.textContent = "achievement: deep focus friend 📚";
  } else if (completedSessions >= 1) {
    achievementText.textContent = "achievement: first session completed 🌱";
  } else {
    achievementText.textContent = "achievement: just getting started 🌱";
  }
}

function newQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}

setInterval(newQuote, 5000);

function chooseSound(type) {
  audioPlayer.src = sounds[type].src;
  musicName.textContent = sounds[type].name;
  miniSong.textContent = sounds[type].name;
}

function playMusic() {
  if (!audioPlayer.src) {
    chooseSound("lofi");
  }

  audioPlayer.play().catch(() => {
    alert("Click play again to start the sound 🎧");
  });
}

function pauseMusic() {
  audioPlayer.pause();
}

function addNote() {
  const noteValue = noteInput.value.trim();

  if (noteValue === "") return;

  createNote(noteValue);
  noteInput.value = "";
  saveNotes();
}

function createNote(text) {
  const note = document.createElement("div");
  note.className = "note";

  note.innerHTML = `
    <span>${text}</span>
    <button onclick="deleteNote(this)">×</button>
  `;

  notesList.appendChild(note);
}

function deleteNote(button) {
  button.parentElement.remove();
  saveNotes();
}

function saveNotes() {
  const notes = [];

  document.querySelectorAll(".note span").forEach(note => {
    notes.push(note.textContent);
  });

  localStorage.setItem("cozyNotes", JSON.stringify(notes));
}

function loadNotes() {
  const savedNotes = JSON.parse(localStorage.getItem("cozyNotes")) || [];

  savedNotes.forEach(text => {
    createNote(text);
  });
}

function changeTheme() {
  const selectedTheme = document.getElementById("themeSelect").value;

  document.body.className = selectedTheme;
  localStorage.setItem("cozyTheme", selectedTheme);
}

function loadTheme() {
  const savedTheme = localStorage.getItem("cozyTheme");

  if (savedTheme) {
    document.body.className = savedTheme;
    document.getElementById("themeSelect").value = savedTheme;
  }
}

noteInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addNote();
  }
});

function changeVolume(value) {
  audioPlayer.volume = value;
}

let focusMode = false;

function toggleFocusMode() {

  focusMode = !focusMode;

  if (focusMode) {

    document.body.classList.add("focus-mode");

    setCatMood("excited");

  } else {

    document.body.classList.remove("focus-mode");

    setCatMood("blink");

  }

}

loadTheme();
loadNotes();
updateTimer();
updateProgress();
chooseSound("lofi");