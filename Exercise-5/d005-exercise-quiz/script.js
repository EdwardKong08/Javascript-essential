const submitButton = document.querySelector("#submit-answer");
const result = document.querySelector("#result");

let tries = 0;
let quizOver = false;

function checkAnswer(selectedValue) {
    if (selectedValue === "C") {
        return "Correct!";
    } else {
        return "Incorrect.";
    }
}

submitButton.addEventListener("click", function () {
    if (quizOver === true) {
        result.textContent = "The quiz is over.";
        return;
    }

    const chosen = document.querySelector('input[name="answer"]:checked');

    tries = tries + 1;

    if (chosen === null) {
        result.textContent = "Select answer.";
        return;
    }

    const message = checkAnswer(chosen.value);

    result.textContent = message + " Tries: " + tries;

    if (message === "Correct") {
        quizOver = true;
    }
});