const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const result = document.querySelector("#result");

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return null;
    }

    return a / b;
}

const addButton = document.querySelector("#add");
const subtractButton = document.querySelector("#subtract");
const multiplyButton = document.querySelector("#multiply");
const divideButton = document.querySelector("#divide");
const clearButton = document.querySelector("#clear");

function calculate(operation) {
    const firstNumber = Number(firstNumberInput.value);
    const secondNumber = Number(secondNumberInput.value);

    if (Number.isNaN(firstNumber) || Number.isNaN(secondNumber)) {
        result.textContent = "Enter two numbers.";
        return;
    }

    const answer = operation(firstNumber, secondNumber);

    if (answer === null) {
        result.textContent = "Cannot divide by zero.";
    } else {
        result.textContent = answer;
    }
}

addButton.addEventListener("click", function () {
    calculate(add);
});

subtractButton.addEventListener("click", function () {
    calculate(subtract);
});

multiplyButton.addEventListener("click", function () {
    calculate(multiply);
});

divideButton.addEventListener("click", function () {
    calculate(divide);
});


clearButton.addEventListener("click", function () {
    firstNumberInput.value = "";
    secondNumberInput.value = "";
});

secondNumberInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        calculate(add);
    }
});