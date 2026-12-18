
# Responding to user actions: my answers

## 1.A classmate wants a "Thank you" message when the customer clicks Checkout. The page has <button id="checkout"> and <p id="message">. What does the page show after the reload, before any click? What happens on a click? Why? What do they change?

The page show Thank you! straight after reload before clicking. When click the button nothing happen because showThanks() already run when page load. They need remove the brackets and use showThanks in addEventListener.

## 2. A classmate wants a search: the customer types a name in <input id="item-name"> and clicks <button id="add-item">, and the message shows Searching for  and the name. The customer types ruler and clicks. What does the message show? Why? What do they change?

The message show Searching for with no name. It is because searchText get the value before customer type ruler. They need move const searchText inside the click listener.

## 3. A classmate wants to show the price with RM2 of delivery. The customer types 5 in <input id="item-price">, and clicks outside the box. What does the message show? Why? What do they change?

The message show With delivery: RM52 because input value is a string. They need use Number(priceInput.value) + 2 to get the correct price.

## 4. "Add to cart" must refuse an item when the name is empty, or the price is empty, or the price is not a number. A classmate writes the check below. Which of the four inputs in the table get into the cart with their check, but must be refused? Why?


Empty name with price 3 will still go into cart. Eraser with empty price also go into cart because && only check when both is empty. They need change && to ||.

## 5. A classmate shows each item of a wishlist with a "Remove" button. The wishlist is ["pen", "bag", "ruler"], and the page shows the three lines. The customer clicks "Remove" on the bag, and then "Remove" on the ruler. What does the page show after each click? What is in wishlist after the two clicks? Why?

After remove bag the page show pen and ruler. After remove ruler the page show pen only. The wishlist still have pen and ruler because the index already changed after removing bag.

## 6. A classmate's "Add to cart" listener appends a new line to the list, and does not change the cart. The cart starts with notebook, pen, bag and pencil, and every "Remove" button calls showCart(cart) after splice, as in the lesson. The customer adds ruler with a price of 3, and then clicks "Remove" on the bag. What does the cart page show after each of the two actions? Why?


After add ruler the page show notebook, pen, bag, pencil and ruler RM3. After remove bag it show notebook, pen, pencil and ruler. This is because ruler already added into the list.

## 7.In the challenge, "Undo" puts the last removed item back into the cart, at the same place where it was. A classmate's "Undo" puts the item back with cart.push(lastRemoved);. Which of these tests gives a wrong result with their version? What does the cart show?

The first test give wrong result because push put pen at the end of array. The cart show notebook, bag, pencil and pen. The other two test give correct result.
