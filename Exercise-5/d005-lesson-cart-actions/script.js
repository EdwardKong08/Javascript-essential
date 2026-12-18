const cart = [
    { name: "notebook", price: 12 },
    { name: "pen", price: 5 },
    { name: "bag", price: 30 },
    { name: "pencil", price: 8 }
];

const list = document.querySelector("#cart-list");
const message = document.querySelector("#message");
const undo = document.querySelector("#undo");
const add = document.querySelector("#add");

let lastRemoved = null;
let lastIndex = 0;

function showCart(cart) {
    list.innerHTML = "";

    cart.forEach(function (item, index) {
        const line = document.createElement("li");
        line.textContent = item.name + " RM" + item.price + " ";

        const button = document.createElement("button");
        button.textContent = "Remove";

        button.addEventListener("click", function () {
            lastRemoved = cart[index];
            lastIndex = index;

            cart.splice(index, 1);
            message.textContent = item.name + " removed.";
            showCart(cart);
        });

        line.append(button);
        list.append(line);
    });
}

add.addEventListener("click", function () {
    const name = document.querySelector("#name").value;
    const price = Number(document.querySelector("#price").value);

    cart.push({ name: name, price: price });
    message.textContent = name + " added.";

    showCart(cart);
});

undo.addEventListener("click", function () {
    if (lastRemoved === null) {
        message.textContent = "Nothing to undo.";
        return;
    }

    cart.splice(lastIndex + 1, 0, lastRemoved);
    message.textContent = lastRemoved.name + " is back.";

    showCart(cart);
});

showCart(cart);