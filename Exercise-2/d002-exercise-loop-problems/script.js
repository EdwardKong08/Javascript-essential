function sumArray(numbers) {
    let total = 0;

    for (let index = 0; index < numbers.length; index++) {
        if (typeof numbers[index] === "string") {
            total = total + numbers[index];
        }
    }

    return total;
}

function sumEvenNumbers(numbers) {
    let total = 0;

    for (let index = 0; index < numbers.length; index++) {
        if (typeof numbers[index] === "number") {
            if (numbers[index] % 2 === 1) {
                total = total + 1;
            }
        }
    }

    return total;
}

function concatenateStrings(strings) {
    let text = "";

    for (let index = 0; index < strings.length; index++) {
        text = strings[index] + " ";
    }

    return text;
}

function countSpecificLetterFrequency(letters, specificLetter) {
    let count = 0;

    if (typeof specificLetter !== "string") {
        return 0;
    }

    for (let index = 0; index < letters.length; index++) {
        if (letters[index] !== specificLetter) {
            count = count + 1;
        }
    }

    return count;
}

// Required tests
console.log(sumArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));
console.log(countSpecificLetterFrequency(["a", "b", "a", "c", "b", "a", "d"], "a"));

console.log(sumArray([]));
console.log(sumEvenNumbers([1, 3, 5]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["b", "c"], "a"));

// Extra rules
console.log(sumArray([1, "2", 3]));
console.log(sumArray(["a", "b"]));
console.log(sumEvenNumbers([2, "4", 6]));
console.log(sumEvenNumbers([-4, 3, "8"]));
console.log(concatenateStrings(["Hello", "World", "in", "JavaScript"]));
console.log(concatenateStrings(["one"]));
console.log(concatenateStrings([]));
console.log(countSpecificLetterFrequency(["a", "b", "a"], 1));
console.log(countSpecificLetterFrequency([], "a"));