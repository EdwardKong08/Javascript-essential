# Color collection methods: my answers

## 1. For each task in Part 2, which method did you use, and what was the output?

| Task | Method | Output |
| --- | --- | --- |
| 1. pink | find() | pink |
| 2. gray | findIndex() | 4 |
| 3. black | some() | true |
| 4. uppercase | map() | ['AQUA', 'RED', 'BLUE', 'PINK', 'GRAY', 'CYAN', 'BLACK'] |
| 5. one string | join() | aqua, red, blue |

## 2. What was the output of the seven calls in "Extra rules"?

```text
pink
pink
not found
not found
[ 'yellow', 'purple', 'orange' ]
[]
[ 'black' ]
```

## 3. What does this code print? Which size is wrong, and why? Give two ways to fix it.

Output:

```text
[ 'large', 'tiny' ]
```

The size "large" is wrong because it has more than four characters.

When "small" is removed, "large" moves from index 1 to index 0. The loop continues to index 1, so "large" is skipped.

## 4. What does this code print? Why? Which method must they use?

Output:

```text
No black
```

This happens because filter() returns an array, not a boolean. The array ["black"] is not equal to true.

They must use some() because it returns true if at least one item matches the condition.
