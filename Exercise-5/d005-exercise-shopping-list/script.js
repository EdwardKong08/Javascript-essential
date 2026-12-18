const itemInput = document.querySelector("#item");
const addButton = document.querySelector("#add-item");
const clearButton = document.querySelector("#clear-list");
const message = document.querySelector("#message");
const shoppingList = document.querySelector("#shopping-list");

const items = [];

function renderItems() {
    shoppingList.innerHTML = "";

    items.forEach(function (item, index) {
        const line = document.createElement("li");
        line.textContent = item + " ";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {
            items.splice(index, 1);
            renderItems();
            message.textContent = item + " removed.";
        });

        line.append(removeButton);
        shoppingList.append(line);
    });
}

function addItem() {
    const item = itemInput.value;

    if (item === "") {
        message.textContent = "Enter an item.";
        return;
    }

    if (items.includes(item)) {
        message.textContent = item + " is already on the list.";
        return;
    }

    items.push(item);
    renderItems();
    message.textContent = item + " added.";
}

addButton.addEventListener("click", function () {
    addItem();
});

clearButton.addEventListener("click", function () {
    shoppingList.innerHTML = "";
    message.textContent = "List cleared.";
});

itemInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addItem();
    }
});

renderItems();