<link rel="stylesheet" href="styles.css">
    const questions = [
{
question: "What does HTML stand for?",
options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Markup Language", "None"],
answer: "Hyper Text Markup Language"
},
{
question: "Which language is used for styling websites?",
options: ["HTML", "CSS", "Python", "Java"],
answer: "CSS"
},
{
question: "Which language makes websites interactive?",
options: ["CSS", "HTML", "JavaScript", "SQL"],
answer: "JavaScript"
},
{
question: "Who developed JavaScript?",
options: ["James Gosling", "Brendan Eich", "Dennis Ritchie", "Mark Zuckerberg"],
answer: "Brendan Eich"
},
{
question: "Which tag is used for a paragraph?",
options: ["<h1>", "<p>", "<div>", "<br>"],
answer: "<p>"
},
{
question: "Which symbol is used for comments in JavaScript?",
options: ["//", "##", "<!--", "**"],
answer: "//"
},
{
question: "Which method prints output in the console?",
options: ["print()", "display()", "console.log()", "write()"],
answer: "console.log()"
},
{
question: "Which HTML tag creates a link?",
options: ["<img>", "<a>", "<link>", "<p>"],
answer: "<a>"
},
{
question: "Which keyword declares a variable?",
options: ["var", "let", "const", "All of these"],
answer: "All of these"
},
{
question: "Which method selects an element by ID?",
options: ["getElementById()", "getClass()", "queryName()", "selectId()"],
answer: "getElementById()"
}
];

let currentIndex = 0;
let score = 0;
let userAnswers = [];

const questionBox = document.getElementById("question");
const optionsBox = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

let bestScore = Number(localStorage.getItem("bestScore")) || 0;

document.getElementById("bestScore").textContent =
"Best Score: " + bestScore + "/10";

function showQuestion() {
    const q = questions[currentIndex];

    questionBox.textContent = q.question;

    document.getElementById("progress").textContent =
    `Question ${currentIndex + 1} of 10`;

    document.getElementById("progressBar").style.width =
    ((currentIndex + 1) / questions.length * 100) + "%";

    optionsBox.innerHTML = "";
    document.getElementById("feedback").textContent = "";
    nextBtn.disabled = true;

    q.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(option, button);
        });

        optionsBox.appendChild(button);
    });
}

function checkAnswer(selected, button) {
    const correct = questions[currentIndex].answer;

    const buttons = optionsBox.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correct) {
            btn.classList.add("correct");
        }
    });

    if (selected === correct) {
        score++;
        button.classList.add("correct");
        document.getElementById("feedback").textContent =
        "Correct Answer!";
    } else {
        button.classList.add("wrong");
        document.getElementById("feedback").textContent =
        "Wrong! Correct answer: " + correct;
    }

    userAnswers.push(selected);
    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById("quiz").hidden = true;
    document.getElementById("result").hidden = false;

    const percentage = score / questions.length * 100;

    document.getElementById("score").textContent =
    `Your Score: ${score}/10 (${percentage}%)`;

    document.getElementById("message").textContent =
    score >= 7 ? "Great Job!" : "Keep Practicing!";

    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem("bestScore", bestScore);

        document.getElementById("bestScore").textContent =
        "Best Score: " + bestScore + "/10";
    }

    const review = document.getElementById("review");
    review.innerHTML = "<h3>Answer Review</h3>";

    questions.forEach((q, i) => {
        const item = document.createElement("p");

        item.textContent =
        `${i + 1}. ${q.question} | Your Answer: ${userAnswers[i]} | Correct Answer: ${q.answer}`;

        review.appendChild(item);
    });
}

document.getElementById("restartBtn").addEventListener("click", () => {
    currentIndex = 0;
    score = 0;
    userAnswers = [];

    document.getElementById("result").hidden = true;
    document.getElementById("quiz").hidden = false;

    showQuestion();
});

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light Mode";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    
<script src="script.js"></script>
                          
    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
});

showQuestion();
</div>

<script src="script.js"></script>
</body>
</html>
