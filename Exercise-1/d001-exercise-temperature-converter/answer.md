```markdown
# Temperature converter: my answers

## 1. What was the output of the required tests, before the extra rules?
86
32.22222222222222
32
null

## 2. What was the output of the six calls in "Extra rules"?
Expected output of the six calls are  212,-40,-459.67,null,null,null.

## 3. A classmate's version gives 86 for `temperatureConverter(30, "C")`, but a wrong result for `temperatureConverter(90, "F")`. What does it return, and which line is wrong? Why is the first formula correct without brackets?
Look at the line for return temperature - 32 * 5 / 9;  ,it gives the wrong result because in mathematics, multiplication and dividing happen first before the subtract and add.It returned 72.2222,the celsius formula works without brackets because multiplication and dividing are already performed first.