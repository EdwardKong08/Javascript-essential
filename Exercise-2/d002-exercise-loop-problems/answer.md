# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?

55
30
HelloWorldinJavaScript
3
0
0
(empty line)
0

## 2. What was the output of the nine calls in "Extra rules"?

4
0
8
-4
Hello World in JavaScript
one
(empty line)
null
0

## 3. What does sumArray([1, 2, 3]) print?
It prints NaN.It goes wrong in the fourth iteration because index
is 3 and there is no item at index 3.The value becomes undefined, so adding it to the
total produces NaN.To fix it, change <= to < by removing the = character.

## 4. What happens when you call the function?
It gives a ReferenceError because count is declaredcinside the loop and cannot be accessed outside it. The count also resets to 0 during every iteration.To fix it, move let count = 0 outside and before the loop.