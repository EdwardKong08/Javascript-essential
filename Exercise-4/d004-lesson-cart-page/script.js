function showShelf(cart, maxPrice) {
    const shelf = document.querySelector("#shelf");
    const title = document.querySelector("#shelf-title");

    let count = 0;

    for (const item of cart) {
        if (item.price < maxPrice) {
            const li = document.createElement("li");
            li.textContent = item.name + " RM " + item.price;
            shelf.appendChild(li);
            count++;
        }
    }

    if (count === 0) {
        const li = document.createElement("li");
        li.textContent = "No bargains today";
        shelf.appendChild(li);
        count++;
    }

    title.textContent = "Bargains " + count;
}

showShelf(cart, 10); 
showShelf(cart, 12);
showShelf(cart, 4); 
showShelf([], 10); 
showShelf(cart, 30); 
cart; 