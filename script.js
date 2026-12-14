const themeButton = document.getElementById("themeButton");
const answerButton = document.getElementById("answerButton");
const quizMessage = document.getElementById("quizMessage");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");
});

answerButton.addEventListener("click", function () {
  quizMessage.textContent =
    "No. Do not open it. Check the message carefully and visit the official website yourself.";
});
