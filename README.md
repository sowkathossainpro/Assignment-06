## WELCOME TO ( সহজ সরল সিম্পল ) ASSIGNMENT-006

#### 1)
###### Features of var ######
## Old way (used before ES6)
## Can be re-declared and re-assigned
## Has function scope (or global scope), not block scope

###### Features of let ######
## Introduced in ES6
## Can be re-assigned, cannot be re-declared in the same scope
## Has block scope (limited to {} block)

###### Features of const ######
## Introduced in ES6
## Cannot be re-assigned and cannot be re-declared
## Has block scope

#### 2) What is the difference between map(), forEach(), and filter()? 
###### forEach() ######
## Used to loop through each element in an array. It just executes a function for every element — it does not return anything.
## forEach() only iterates — it doesn’t make a new array.
## Use forEach() when we just want to do something with each item.

###### map() ######
## Used to transform each element of an array and returns a new array of the same length.
## map() creates a new array based on the return value of the callback.
## Use map() when we need a new array with modified elements.

###### filter() ######
## Used to select specific elements from an array that match a condition. It returns a new array with only the items that passed the test.
## Use filter() when you need to keep only some items based on a condition.

#### 3) What are arrow functions in ES6?
## Arrow functions were introduced in ES6 (ECMAScript 2015) and are a shorter, cleaner way to write functions in JavaScript.
## Single line (implicit return) EX: const add = (a, b) => a + b;
## Multiple lines (explicit return) EX: js const add = (a, b) => { const sum = a + b; return sum; }
## One parameter EX: const square = x => x * x;
## No parameters EX: const greet = () => console.log("Hello!");
 
#### 4) How does destructuring assignment work in ES6?
## Destructuring assignment in ES6 is a powerful feature that lets we unpack (extract) values from arrays or objects into individual variables — in a very clean, short way. EX: const [a, b, c] = [10, 20, 30];console.log(a, b, c); Output = 10 20 30

#### 5) Explain template literals in ES6. How are they different from string concatenation?
## Template literals are strings enclosed in backticks EX: ( ` ← not single ' or double " quotes).

#### They allow:
## Embedding variables directly (${variable})
## Writing multi-line strings easily
## Adding expressions inside strings
