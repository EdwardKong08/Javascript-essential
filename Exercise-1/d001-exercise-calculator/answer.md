# Basic calculator: my answers

## 1. What was the output of the required tests, before the extra rules?
Expected output of the required tests before the extra rules below,
15
5
50
2
null
null

## 2. What was the output of the five calls in "Extra rules"?
Expected of the output ofr the five calls in extra rules below,
7.5
5
Cannot divide by zero
Unknown operation
Unknown operation

## 3. A classmate checks for zero first. What does `basicCalculator(10, 0, "add")` return? Is that right? Where must the check for zero go?
It returns null, which is incorrect because 10 + 0 should return 10.The check for zero must be inside the divide operation because only division by zero is invalid.