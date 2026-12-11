# Grading system: my answers

## 1. What was the output of the required tests, before the extra rules?
The output of the required tests before the extra rules below,
A
B
B
C
C
D
D
F
null
null
null

## 2. What was the output of the six calls in "Extra rules"?
Expected output of the six call in Extra rules are below,
Score 95: A+
Score 94.5: A
Score 89.5: B
Score 59.5: F
null
null

## 3. A classmate wrote the checks from the lowest grade up. Which grades can this function return? Give one score that gets a wrong grade, and explain why.
The function can only return D and F.Like a score of 90 returns D instead of A because the first condition (score >= 60) is true.The return statement ends the function before checking the other conditions in order.