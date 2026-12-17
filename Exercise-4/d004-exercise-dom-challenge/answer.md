# DOM manipulation challenge: my answers

## 1. After Part 1, what does the Console show for the elements that you logged? What does the Elements panel show inside `<div id="container">`?
The Console show the heading, description, box, container and note elements. Inside container have the box and Click Me button. The note is removed from page.

## 2. What was the output of the seven calls in "Extra rules"? What does the page show after them?
The predicted output is 2, 3, 4, true, false, false, true. The page show description and four buttons. The heading, box and note is removed.

## 3. A classmate wants to turn the box blue. The CSS has the rule `#box.is-blue { background: blue; }`. The box stays red, and the Console shows no error. Why? What do they change?

```js
const box = document.querySelector("#box");
box.classList.add(".is-blue");
```
The box stay red because class name is wrong. They should remove the dot and change to box.classList.add("is-blue").

## 4. A classmate wants to remove the note `<p id="removable-note">`. What happens when this code runs? Why? What do they change?

```js
const notes = document.querySelectorAll("#removable-note");
notes.remove();
```
The note will remove because querySelectorAll find all the element with removable-note id.

## 5. A classmate writes this code to change the heading `<h1 id="heading">`. What does the Console show? Why? What do they change?

```js
const heading = document.querySelector("heading");
heading.textContent = "DOM Manipulation Challenge";
```
The Console show error because heading is null. They forgot to put # before heading. They need change to document.querySelector("#heading").