// SLANG QUIZ: 10 random questions from words.js, with a shareable score.
var QUESTION_COUNT = 10;
var questions = [];
var current = 0;
var score = 0;

function shuffle(list) {
  var a = list.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function newQuiz() {
  questions = shuffle(WORDS).slice(0, QUESTION_COUNT).map(function (answer) {
    var wrong = shuffle(WORDS.filter(function (w) { return w !== answer; })).slice(0, 3);
    return { answer: answer, choices: shuffle([answer].concat(wrong)) };
  });
  current = 0;
  score = 0;
  document.getElementById("quiz").hidden = false;
  document.getElementById("quizEnd").hidden = true;
  showQuestion();
}

function showQuestion() {
  var q = questions[current];
  document.getElementById("qProgress").textContent = "Question " + (current + 1) + " of " + QUESTION_COUNT + "  ·  Score: " + score;
  document.getElementById("qText").textContent = "What does “" + q.answer.word + "” mean?";
  document.getElementById("qFeedback").textContent = "";
  document.getElementById("qNext").hidden = true;

  var box = document.getElementById("qOptions");
  box.textContent = "";
  q.choices.forEach(function (choice) {
    var btn = document.createElement("button");
    btn.className = "q-option";
    btn.textContent = choice.meaning;
    btn.addEventListener("click", function () { answer(btn, choice); });
    box.appendChild(btn);
  });
}

function answer(clicked, choice) {
  var q = questions[current];
  var buttons = document.querySelectorAll(".q-option");
  buttons.forEach(function (b) {
    b.disabled = true;
    if (b.textContent === q.answer.meaning) b.classList.add("right");
  });

  var feedback = document.getElementById("qFeedback");
  feedback.textContent = "";
  if (choice === q.answer) {
    score++;
    feedback.appendChild(document.createTextNode("✅ Correct! "));
  } else {
    clicked.classList.add("wrong");
    feedback.appendChild(document.createTextNode("❌ Not quite. "));
  }
  var link = document.createElement("a");
  link.href = "words/" + slugify(q.answer.word) + ".html";
  link.textContent = "Learn more about “" + q.answer.word + "”";
  feedback.appendChild(link);

  var next = document.getElementById("qNext");
  next.textContent = current + 1 < QUESTION_COUNT ? "Next question →" : "See my score →";
  next.hidden = false;
  next.focus();
}

function finish() {
  document.getElementById("quiz").hidden = true;
  document.getElementById("quizEnd").hidden = false;
  document.getElementById("scoreText").textContent = score + " out of " + QUESTION_COUNT;

  var message;
  if (score === 10) message = "Perfect score! You're officially the GOAT. 🐐";
  else if (score >= 8) message = "You ate! Your grandkids will be shook. 🔥";
  else if (score >= 5) message = "Not bad at all. A little more practice and you'll be fluent.";
  else if (score >= 3) message = "You're learning! Check the Word of the Day to level up.";
  else message = "Big yikes. 😬 Good thing there's a new word every day!";
  document.getElementById("scoreMsg").textContent = message;
}

function shareText() {
  return "I scored " + score + " out of " + QUESTION_COUNT + " on the Grandkid Slang Quiz! Can you beat me? https://grandkidslang.com/quiz.html";
}

document.getElementById("qNext").addEventListener("click", function () {
  current++;
  if (current < QUESTION_COUNT) showQuestion();
  else finish();
});

document.getElementById("playAgain").addEventListener("click", newQuiz);

document.getElementById("shareScore").addEventListener("click", function () {
  var status = document.getElementById("shareStatus");
  if (navigator.share) {
    navigator.share({ text: shareText() }).catch(function () {});
  } else {
    copyText(shareText()).then(function () {
      status.textContent = "✅ Copied! Paste it into a text or a Facebook post.";
    });
  }
});

newQuiz();
