// ================================
// QUIZ.JS
// ================================

// Get selected category and language
const category = localStorage.getItem("category");
const language = localStorage.getItem("language") || "en";

// Filter questions by category
const quizQuestions = questions.filter(q => q.category === category);

let currentQuestion = 0;
let score = 0;
let timeLeft = 60;

// Check if category has questions
if (quizQuestions.length === 0) {
    alert("No questions found for this category!");
    window.location.href = "category.html";
}

// Category title (multi-language)
const categoryNames = {
    en: {
        "General Knowledge": "🌍 General Knowledge",
        "Computer Science": "💻 Computer Science",
        "Mathematics": "➗ Mathematics",
        "Science": "🔬 Science",
        "Hindi": "📖 Hindi"
    },

    hi: {
        "General Knowledge": "🌍 सामान्य ज्ञान",
        "Computer Science": "💻 कंप्यूटर विज्ञान",
        "Mathematics": "➗ गणित",
        "Science": "🔬 विज्ञान",
        "Hindi": "📖 हिन्दी"
    },

    od: {
        "General Knowledge": "🌍 ସାଧାରଣ ଜ୍ଞାନ",
        "Computer Science": "💻 କମ୍ପ୍ୟୁଟର ବିଜ୍ଞାନ",
        "Mathematics": "➗ ଗଣିତ",
        "Science": "🔬 ବିଜ୍ଞାନ",
        "Hindi": "📖 ହିନ୍ଦୀ"
    }
};

// Show category title
document.getElementById("categoryTitle").innerText =
categoryNames[language][category];

document.getElementById("total").innerText =
quizQuestions.length;

// ================================
// LOAD QUESTION
// ================================

function loadQuestion() {

    if (currentQuestion >= quizQuestions.length) {
        finishQuiz();
        return;
    }

    document.getElementById("current").innerText = currentQuestion + 1;

    const q = quizQuestions[currentQuestion];

    document.getElementById("question").innerText = q.question[language];

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    // Create array with option text and original index
    let optionList = q.options[language].map((text, index) => ({
    text: text,
    correct: index === (q.answer - 1)
}));
   

    // Shuffle options
    optionList.sort(() => Math.random() - 0.5);

    optionList.forEach(option => {

        const btn = document.createElement("button");
        btn.className = "option";
        btn.innerText = option.text;

        btn.onclick = function () {

            document.querySelectorAll(".option").forEach(b => {
                b.disabled = true;
            });

            if (option.correct) {

                btn.style.background = "green";
                btn.style.color = "white";
                score++;

            } else {

                btn.style.background = "red";
                btn.style.color = "white";

                document.querySelectorAll(".option").forEach(button => {
                    if (button.innerText === optionList.find(o => o.correct).text) {
                        button.style.background = "green";
                        button.style.color = "white";
                    }
                });

            }

        };

        optionsDiv.appendChild(btn);
        optionsDiv.appendChild(document.createElement("br"));
        optionsDiv.appendChild(document.createElement("br"));

    });

}

// First Question
loadQuestion();

// ================================
// NEXT BUTTON
// ================================

document.getElementById("nextBtn").onclick = function () {

    currentQuestion++;

    loadQuestion();

};

// ================================
// TIMER (1 Minute)
// ================================

const timer = setInterval(function () {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("time").innerText =
        (minutes < 10 ? "0" + minutes : minutes)
        + ":" +
        (seconds < 10 ? "0" + seconds : seconds);

    timeLeft--;

    if (timeLeft < 0) {

        clearInterval(timer);

        finishQuiz();

    }

}, 1000);

// ================================
// FINISH QUIZ
// ================================

function finishQuiz() {

    clearInterval(timer);

    localStorage.setItem("score", score);

    localStorage.setItem(
        "total",
        quizQuestions.length
    );

    const percentage =
    Math.round((score / quizQuestions.length) * 100);

    localStorage.setItem(
        "percentage",
        percentage
    );

    window.location.href = "result.html";

}