const app = document.getElementById("app");
let currentExercise = 0;

const exercises = [
  {
    type: "multiple",
    title: "Exercise 1: Multiple Choice",
    questions: [
      {
        q: "If you mix red and blue, you …",
        options: ["get purple", "will get purple"],
        correct: 0
      },
      {
        q: "If she studies hard, she …",
        options: ["passes the exam", "will pass the exam"],
        correct: 1
      }
    ]
  },

  {
    type: "fill",
    title: "Exercise 2: Fill in the blanks",
    questions: [
      {
        q: "If you ___ water to 100°C, it ___ .",
        answers: ["heat", "boils"]
      },
      {
        q: "If it ___ tomorrow, we ___ at home.",
        answers: ["rains", "will stay"]
      }
    ]
  },

  {
    type: "partial",
    title: "Exercise 3: Partial Matching",
    questions: [
      "If you don’t water the plants, … (they die)",
      "If it rains tomorrow, … (we stay at home)"
    ]
  },

  {
    type: "transform",
    title: "Exercise 4: Sentence Transformation",
    questions: [
      "She will miss the bus if she leaves late. (Rewrite as 0 conditional)",
      "Plants die if they don’t get water. (Rewrite as 1 conditional)"
    ]
  },

  {
    type: "creative",
    title: "Exercise 5: Creative Writing",
    task: "Write 5 sentences using 0 and 1 conditionals."
  }
];

function renderExercise() {
  const ex = exercises[currentExercise];
  app.innerHTML = `<h2>${ex.title}</h2>`;

  if (ex.type === "multiple") {
    ex.questions.forEach(q => {
      app.innerHTML += `<p>${q.q}</p>`;
      q.options.forEach((opt, i) => {
        app.innerHTML += `<button onclick="checkAnswer(${i}, ${q.correct})">${opt}</button>`;
      });
    });
  }

  if (ex.type === "fill") {
    ex.questions.forEach(q => {
      app.innerHTML += `<p>${q.q}</p>`;
      q.answers.forEach(() => {
        app.innerHTML += `<input placeholder="Type here">`;
      });
    });
  }

  if (ex.type === "partial" || ex.type === "transform") {
    ex.questions.forEach(q => {
      app.innerHTML += `<p>${q}</p><input placeholder="Your sentence">`;
    });
  }

  if (ex.type === "creative") {
    app.innerHTML += `<p>${ex.task}</p><textarea rows="6"></textarea>`;
  }

  app.innerHTML += `<button onclick="nextExercise()">Next Exercise</button>`;
}

function checkAnswer(choice, correct) {
  alert(choice === correct ? "Correct!" : "Try again!");
}

function nextExercise() {
  currentExercise++;
  if (currentExercise < exercises.length) {
    renderExercise();
  } else {
    app.innerHTML = "<h2>Well done! You finished the course 🎉</h2>";
  }
}

renderExercise();
