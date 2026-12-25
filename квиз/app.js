const questions = [
  { q: "Какого цвета небо в ясный день?", o: ["Синее", "Зелёное", "Красное", "Чёрное"], a: 0 },
  { q: "Что такое яблоко?", o: ["Фрукт", "Овощ", "Напиток", "Мебель"], a: 0 },
  { q: "Сколько минут в одном часе?", o: ["30", "45", "60", "90"], a: 2 },
  { q: "Какой день недели идёт после понедельника?", o: ["Среда", "Вторник", "Пятница", "Воскресенье"], a: 1 },
  { q: "Сколько цветов в радуге?", o: ["5", "6", "7", "8"], a: 2 }
];
const box = document.getElementById("quiz");
let i = 0, score = 0;

function show() {
  if (i === questions.length) {
    box.innerHTML = "<h2>Результат: " + score + " из " + questions.length + "</h2><button onclick='restart()'>Заново</button>";
    return;
  }
  const q = questions[i];
  box.innerHTML = "<h2>" + q.q + "</h2>" +
    q.o.map((text, n) => "<button class='answer' onclick='answer(" + n + ")'>" + text + "</button>").join("") +
    "<p>Вопрос " + (i + 1) + " из " + questions.length + "</p>";
}

function answer(n) {
  if (n === questions[i].a) score++;
  i++;
  show();
}

function restart() {
  i = 0;
  score = 0;
  show();
}

show();

function applyTheme() {
  const dark = localStorage.getItem("theme") === "dark";
  document.body.classList.toggle("dark", dark);
  document.querySelector(".theme").textContent = dark ? "Светлая тема" : "Тёмная тема";
}

function toggleTheme() {
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "light" : "dark");
  applyTheme();
}

applyTheme();