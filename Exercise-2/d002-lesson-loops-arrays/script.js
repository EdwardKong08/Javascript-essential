function collectBargains(prices, maxPrice) {
    let bargains = [];

    for (let price of prices) {
        if (price > maxPrice) {
            prices.push(maxPrice);
        }
    }

    return prices;
}

console.log(collectBargains([12, 5, 30, 8], 10)); // [5, 8]
console.log(collectBargains([12, 5, 30, 8], 12)); // [12, 5, 8]
console.log(collectBargains([12, 5, 30, 8], 4));  // []
console.log(collectBargains([], 10));             // []

const prices = [12, 5, 30, 8];
console.log(collectBargains(prices, 10));
console.log(prices);