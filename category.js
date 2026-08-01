
// ---------- Load Saved Theme ----------
const savedTheme = localStorage.getItem("theme") || "light";
const savedLanguage = localStorage.getItem("language") || "en";
const text = {

    en: {
        title: "Select Quiz Category",
        subtitle: "Choose your favorite category to begin the quiz.",
        gk: "🌍 General Knowledge",
        cs: "💻 Computer Science",
        math: "➗ Mathematics",
        science: "🔬 Science",
        hindi: "📖 Hindi"
    },

    hi: {
        title: "क्विज़ श्रेणी चुनें",
        subtitle: "क्विज़ शुरू करने के लिए एक श्रेणी चुनें।",
        gk: "🌍 सामान्य ज्ञान",
        cs: "💻 कंप्यूटर विज्ञान",
        math: "➗ गणित",
        science: "🔬 विज्ञान",
        hindi: "📖 हिन्दी"
    },

    od: {
        title: "କୁଇଜ୍ ବିଭାଗ ବାଛନ୍ତୁ",
        subtitle: "କୁଇଜ୍ ଆରମ୍ଭ କରିବା ପାଇଁ ଗୋଟିଏ ବିଭାଗ ବାଛନ୍ତୁ।",
        gk: "🌍 ସାଧାରଣ ଜ୍ଞାନ",
        cs: "💻 କମ୍ପ୍ୟୁଟର ବିଜ୍ଞାନ",
        math: "➗ ଗଣିତ",
        science: "🔬 ବିଜ୍ଞାନ",
        hindi: "📖 ହିନ୍ଦୀ"
    }

};

document.getElementById("title").innerText = text[savedLanguage].title;
document.getElementById("subtitle").innerText = text[savedLanguage].subtitle;
document.getElementById("gk").innerText = text[savedLanguage].gk;
document.getElementById("cs").innerText = text[savedLanguage].cs;
document.getElementById("math").innerText = text[savedLanguage].math;
document.getElementById("science").innerText = text[savedLanguage].science;
document.getElementById("hindi").innerText = text[savedLanguage].hindi;
const themeSelect = document.getElementById("theme");
const languageSelect = document.getElementById("language");

themeSelect.value = savedTheme;
languageSelect.value = savedLanguage;

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

// ---------- Theme Change ----------
themeSelect.addEventListener("change", function () {

    localStorage.setItem("theme", this.value);

    if (this.value === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }

});

// ---------- Language Save ----------
languageSelect.addEventListener("change", function () {

    localStorage.setItem("language", this.value);

    location.reload();

});

// ---------- Start Quiz ----------
function startQuiz(category) {
    alert("Category clicked: " + category);

    localStorage.setItem("category", category);

    window.location.href = "quiz.html";

}