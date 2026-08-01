const score = Number(localStorage.getItem("score"));
const total = Number(localStorage.getItem("total"));

const percentage = ((score / total) * 100).toFixed(0);

document.getElementById("score").innerText =
    "Score : " + score + " / " + total;

document.getElementById("percentage").innerText =
    "Percentage : " + percentage + "%";

let remark = "";

if (percentage >= 80) {
    remark = "🏆 Excellent!";
}
else if (percentage >= 60) {
    remark = "😊 Good Job!";
}
else if (percentage >= 40) {
    remark = "🙂 Keep Practicing!";
}
else {
    remark = "❌ Better Luck Next Time!";
}

document.getElementById("remark").innerText = remark;

function restartQuiz() {

    localStorage.clear();

    window.location.href = "index.html";

}