
# Shopping list: my answers

## 1. What did the list and the message show after each of the seven actions in Part 1?

1. List show rice with spaces and message show rice added.
2. List show rice and tea. Message show tea added.
3. Empty spaces also added into the list.
4. List show rice, tea, empty spaces and tea again. Message show tea added.
5. List become empty and message show List cleared.
6. List still empty and message show List cleared.
7. Old items come back with milk. Message show milk added.

## 2. What did the list and the message show after each of the eight actions in "Extra rules"?

1. List show rice and message show rice added.
2. List show rice and Rice because capital letter is different.
3. List show rice, Rice and tea. Message show tea added.
4. List show rice, Rice, tea and eggs. Message show eggs added.
5. Tea is removed and message show tea removed.
6. Eggs is removed and message show eggs removed.
7. List show rice, Rice and TEA. Message show TEA added.
8. List become empty after Clear. When add rice again it show rice is already on the list.

## 3. What does the list show after each action? Why? What do they change?

When click Clear the list become empty but array still have rice and tea. When add milk the old item come back. They need use items.splice(0, items.length) to clear the array also.

## 4. How many lines does the list show after the third Add? Why? What do they change?

It show 6 lines because every time renderItems run it add all items again without clear the old lines. They need put shoppingList.innerHTML = "" at beginning of function.
