
# Simple calculator: my answers

## 1. What did the result paragraph show for each test of Part 1?

| Numbers | Button | Result |
| --- | --- | --- |
| `10` and `5` | Add | 15 |
| `10` and `5` | Subtract | 5 |
| `10` and `5` | Multiply | 50 |
| `10` and `5` | Divide | 2 |
| `1.5` and `2` | Multiply | 3 |
| `-4` and `3` | Add | -1 |
| (empty) and `5` | Add | 5 |
| `abc` and `5` | Subtract | Enter two numbers. |
| `8` and `0` | Divide | Cannot divide by zero. |
| `0` and `8` | Divide | 0 |

## 2. What did the boxes and the result paragraph show after each of the six actions in "Extra rules"?

When press Enter with 7 and 2 the result show 9. When click Divide it show 3.5. After click Clear both box become empty but result still show 3.5. When click Multiply it show 0. Type 6 in first box and press Enter nothing change. After type 3 in second box and press Enter it show 9.

## 3. A classmate's Add button shows 105 for 10 and 5. What is wrong? What do they change?

It show 105 because the value is string not number. They need use Number() to convert the value before add the two number.

## 4. Which tests of Part 1 give a wrong result with their check? What do those tests show, and why?

The empty box and 5 test give wrong result. It show 5 because Number() convert empty string into 0. They need also check if the box is empty before calculate.
