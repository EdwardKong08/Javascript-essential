const heading = document.querySelector("#heading");
console.log(heading);
heading.textContent = "DOM Manipulation Challenge";

const description = document.querySelector("#description");
console.log(description);
description.textContent = "Use JavaScript to modify this webpage.";

const box = document.querySelector("#box");
console.log(box);
box.classList.add("blue");

const button = document.createElement("button");
button.textContent = "Click Me";
button.setAttribute("type", "button");

const container = document.querySelector("#container");
console.log(container);
container.append(button);

const note = document.querySelector("#removable-note");
console.log(note);
note.remove();

function addButton(label) {
    const newButton = document.createElement("button");
    newButton.textContent = label;
    newButton.setAttribute("type", "button");
    container.append(newButton);

    return container.querySelectorAll("button").length;
}

function removeById(id) {
    const element = document.querySelector("#" + id);

    if (element === null) {
        return false;
    }

    element.remove();
    return true;
}

console.log(addButton("Save"));
console.log(addButton(""));
console.log(addButton("Cancel"));
console.log(removeById("box"));
console.log(removeById("box"));
console.log(removeById("removable-note"));
console.log(removeById("heading"));