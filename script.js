const quizData = [

  {
    type: "single",
    question: "Which language is used for web styling?",
    options: ["HTML", "Python", "CSS", "Java"],
    answer: "CSS"
  },

  {
    type: "multi",
    question: "Select Frontend Technologies",
    options: ["HTML", "CSS", "Python", "JavaScript"],
    answer: ["HTML", "CSS", "JavaScript"]
  },

  {
    type: "fill",
    question: "Fill in the blank: JavaScript is used to make websites ________.",
    answer: "interactive"
  },

  {
    type: "single",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars"
  }

];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const questionNumberEl = document.getElementById("questionNumber");
const scoreBox = document.getElementById("scoreBox");
const quizBox = document.getElementById("quizBox");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progressBar");

function loadQuestion(){

  const currentQuiz = quizData[currentQuestion];

  questionNumberEl.innerText =
    `Question ${currentQuestion + 1} of ${quizData.length}`;

  questionEl.innerText = currentQuiz.question;

  optionsEl.innerHTML = "";

  updateProgress();

  if(currentQuiz.type === "single"){

    currentQuiz.options.forEach(option => {

      const div = document.createElement("div");
      div.classList.add("option");
      div.innerText = option;

      div.onclick = () => {

        document.querySelectorAll(".option")
          .forEach(opt => opt.classList.remove("selected"));

        div.classList.add("selected");

        userAnswers[currentQuestion] = option;
      };

      optionsEl.appendChild(div);

    });

  }

  else if(currentQuiz.type === "multi"){

    currentQuiz.options.forEach(option => {

      const div = document.createElement("div");
      div.classList.add("option");

      div.innerHTML =
      `<input type="checkbox" value="${option}"> ${option}`;

      div.onclick = () => {

        const checkbox = div.querySelector("input");

        checkbox.checked = !checkbox.checked;

        div.classList.toggle("selected");

        const selected = [];

        document.querySelectorAll("input[type='checkbox']:checked")
          .forEach(cb => selected.push(cb.value));

        userAnswers[currentQuestion] = selected;
      };

      optionsEl.appendChild(div);

    });

  }

  else if(currentQuiz.type === "fill"){

    const input = document.createElement("input");

    input.type = "text";
    input.placeholder = "Type your answer here...";

    input.oninput = () => {

      userAnswers[currentQuestion] = input.value;

    };

    optionsEl.appendChild(input);

  }

}

function nextQuestion(){

  if(currentQuestion < quizData.length - 1){

    currentQuestion++;
    loadQuestion();

  }
  else{

    calculateScore();
    showScore();

  }

}

function prevQuestion(){

  if(currentQuestion > 0){

    currentQuestion--;
    loadQuestion();

  }

}

function calculateScore(){

  score = 0;

  quizData.forEach((quiz, index) => {

    const userAnswer = userAnswers[index];

    if(quiz.type === "single"){

      if(userAnswer === quiz.answer){

        score++;

      }

    }

    else if(quiz.type === "multi"){

      if(
        JSON.stringify((userAnswer || []).sort()) ===
        JSON.stringify(quiz.answer.sort())
      ){

        score++;

      }

    }

    else if(quiz.type === "fill"){

      if(
        userAnswer &&
        userAnswer.toLowerCase().trim() ===
        quiz.answer.toLowerCase()
      ){

        score++;

      }

    }

  });

}

function showScore(){

  quizBox.style.display = "none";

  scoreBox.style.display = "block";

  scoreEl.innerText = `${score} / ${quizData.length}`;

}

function restartQuiz(){

  currentQuestion = 0;

  score = 0;

  userAnswers = [];

  quizBox.style.display = "block";

  scoreBox.style.display = "none";

  loadQuestion();

}

function updateProgress(){

  const progress =
    ((currentQuestion) / quizData.length) * 100;

  progressBar.style.width = progress + "%";

}

loadQuestion();