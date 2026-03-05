let words = [];
let currentIndex = 0;

window.onload = () => {

if(document.getElementById("chapterSelect")){
loadChapters();
}

if(document.getElementById("chapterForWord")){
loadChaptersForWord();
}

};

function loadChapters() {
  fetch("/chapters")
    .then(res => res.json())
    .then(data => {
      const select = document.getElementById("chapterSelect");
      select.innerHTML = "<option value=''>Select Chapter</option>";

      data.forEach(ch => {
        const option = document.createElement("option");
        option.value = ch.id;
        option.textContent = ch.name;
        select.appendChild(option);
      });
    });
}

function startGame() {
  const chapterId = document.getElementById("chapterSelect").value;

  if (!chapterId) {
    alert("Please select a chapter");
    return;
  }

  fetch(`/words/${chapterId}`)
    .then(res => res.json())
    .then(data => {
      if (data.length === 0) {
        alert("No words in this chapter");
        return;
      }

     words = data;
     shuffleArray(words);  // 🔥 shuffle here
     currentIndex = 0;

      document.getElementById("gameArea").style.display = "block";
      showWord();
    });
}

function showWord() {
  if (currentIndex >= words.length) {
    alert("Chapter completed!");
    document.getElementById("gameArea").style.display = "none";
    return;
  }

  document.getElementById("japaneseWord").textContent =
    words[currentIndex].japanese;

  document.getElementById("answer").value = "";
  document.getElementById("result").textContent = "";
}

function checkAnswer() {
  const userAnswer =
    document.getElementById("answer").value.trim().toLowerCase();

  const correctAnswer = words[currentIndex].english.toLowerCase();

  if (userAnswer === correctAnswer) {
    document.getElementById("result").textContent = "✅ Correct!";
  } else {
    document.getElementById("result").textContent =
      "❌ Wrong! Correct answer: " + words[currentIndex].english;
  }

  currentIndex++;

  setTimeout(showWord, 1000);
}

function addChapter() {
  const name = document.getElementById("newChapter").value;

  fetch("/add-chapter", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name })
  })
    .then(res => res.text())
    .then(msg => {
      alert(msg);
      document.getElementById("newChapter").value = "";
      loadChapters();
      loadChaptersForWord();
    });
}

function loadChaptersForWord() {
  fetch("/chapters")
    .then(res => res.json())
    .then(data => {
      const select = document.getElementById("chapterForWord");
      select.innerHTML = "";

      data.forEach(ch => {
        const option = document.createElement("option");
        option.value = ch.id;
        option.textContent = ch.name;
        select.appendChild(option);
      });
    });
}

function addWord() {
  const japanese = document.getElementById("newJapanese").value;
  const english = document.getElementById("newEnglish").value;
  const chapter_id = document.getElementById("chapterForWord").value;

  fetch("/add-word", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ japanese, english, chapter_id })
  })
    .then(res => res.text())
    .then(msg => {
      alert(msg);
      document.getElementById("newJapanese").value = "";
      document.getElementById("newEnglish").value = "";
    });
}

document.getElementById("answer").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    event.preventDefault(); // stops page refresh
    checkAnswer();
  }
});

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}