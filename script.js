console.log("Welcome to EduRise!");

// ==============================
// STUDY TIMER
// ==============================

let timeLeft = 25 * 60;
let timerId = null;

function updateTimer() {
  const timer = document.getElementById("timer");
  if (!timer) return;

  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;

  timer.innerText =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

const startBtn = document.getElementById("startBtn");

if (startBtn) {
  startBtn.addEventListener("click", function() {
    if (timerId !== null) return;

    timerId = setInterval(function() {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimer();
      } else {
        clearInterval(timerId);
        timerId = null;
        alert("Study session completed!");
      }
    }, 1000);
  });
}

const pauseBtn = document.getElementById("pauseBtn");

if (pauseBtn) {
  pauseBtn.addEventListener("click", function() {
    clearInterval(timerId);
    timerId = null;
  });
}

const resetBtn = document.getElementById("resetBtn");

if (resetBtn) {
  resetBtn.addEventListener("click", function() {
    clearInterval(timerId);
    timerId = null;
    timeLeft = 25 * 60;
    updateTimer();
  });
}

updateTimer();


// ==============================
// CGPA CALCULATOR
// ==============================

const calculateBtn = document.getElementById("calculateBtn");

if (calculateBtn) {
  calculateBtn.addEventListener("click", function() {
    let totalPoints = 0;
    let totalCredits = 0;

    for (let i = 1; i <= 3; i++) {
      let gradeInput = document.getElementById("grade" + i);
      let creditInput = document.getElementById("credit" + i);

      let grade = Number(gradeInput.value);
      let credit = Number(creditInput.value);

      if (
        gradeInput.value === "" ||
        creditInput.value === "" ||
        !Number.isFinite(grade) ||
        !Number.isFinite(credit) ||
        grade < 0 || grade > 10 || credit <= 0
      ) {
        alert("Please enter valid grade and credit values!");
        return;
      }

      totalPoints += grade * credit;
      totalCredits += credit;
    }

    let cgpa = totalPoints / totalCredits;

    document.getElementById("result").innerText =
      "Your CGPA is: " + cgpa.toFixed(2);
  });
}


// ==============================
// NOTES SEARCH
// ==============================

const notesSearch = document.getElementById("notesSearch");

if (notesSearch) {
  notesSearch.addEventListener("input", function() {
    let searchValue = notesSearch.value.toLowerCase();

    document.querySelectorAll(".note-card").forEach(function(card) {
      card.style.display =
        card.innerText.toLowerCase().includes(searchValue)
          ? "block"
          : "none";
    });

    document.querySelectorAll(".note-content").forEach(function(section) {
      section.style.display =
        section.innerText.toLowerCase().includes(searchValue)
          ? "block"
          : "none";
    });
  });
}


// ==============================
// CLEAR NOTES SEARCH
// ==============================

const clearSearch = document.getElementById("clearSearch");

if (clearSearch) {
  clearSearch.addEventListener("click", function() {
    if (notesSearch) notesSearch.value = "";

    document.querySelectorAll(".note-card, .note-content")
      .forEach(function(item) {
        item.style.display = "block";
      });
  });
}


// ==============================
// PRACTICE QUIZ
// ==============================

const correctAnswers = {
  q1: "a",
  q2: "b",
  q3: "a",
  q4: "b",
  q5: "c"
};

const submitQuiz = document.getElementById("submitQuiz");

if (submitQuiz) {
  submitQuiz.addEventListener("click", function() {
    let score = 0;

    for (let question in correctAnswers) {
      let selected = document.querySelector(
        'input[name="' + question + '"]:checked'
      );

      if (selected && selected.value === correctAnswers[question]) {
        score++;
      }
    }

    document.getElementById("quizResult").innerText =
      "Your Score: " + score + " / 5";
  });
}


// ==============================
// RESTART QUIZ
// ==============================

const restartQuiz = document.getElementById("restartQuiz");

if (restartQuiz) {
  restartQuiz.addEventListener("click", function() {
    document.querySelectorAll('.quiz input[type="radio"]')
      .forEach(function(input) {
        input.checked = false;
      });

    document.getElementById("quizResult").innerText = "";
  });
}

// ==============================
// BACK TO TOP BUTTON
// ==============================

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  });

  backToTop.addEventListener("click", function() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


// ==============================
// DARK MODE
// ==============================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

  // Previously selected theme load karo
  let savedTheme = localStorage.getItem("eduriseTheme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  // Button ka text update karo
  function updateThemeButton() {
    if (document.body.classList.contains("dark-mode")) {
      themeToggle.innerText = "☀️ Light Mode";
    } else {
      themeToggle.innerText = "🌙 Dark Mode";
    }
  }

  updateThemeButton();

  // Theme change karo
  themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("eduriseTheme", "dark");
    } else {
      localStorage.setItem("eduriseTheme", "light");
    }

    updateThemeButton();
  });
}