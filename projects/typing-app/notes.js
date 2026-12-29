/*





# COMPLETE JAVASCRIPT REVISION NOTES
### Beginner to Advanced Beginner | Concepts + Syntax + Examples + Interview/Exam Questions

---

# CONTENTS

1. Introduction to JavaScript
2. Console
3. Variables: var, let, const
4. Identifiers and Keywords
5. Data Types
6. Numbers and NaN
7. Operators and Operator Precedence
8. Unary Operators
9. Boolean, Null and Undefined
10. TypeScript
11. Strings and String Methods
12. Template Literals
13. Conditional Statements
14. Switch Statements
15. Alerts, Prompts and Confirm
16. Arrays
17. Array Methods
18. Loops
19. Objects and Object Literals
20. Math Object
21. Functions
22. Scope and Lexical Scope
23. Higher-Order Functions
24. Arrow Functions
25. Timers
26. Array Higher-Order Methods
27. Default Parameters
28. Spread and Rest Operators
29. Destructuring
30. DOM
31. DOM Manipulation
32. DOM Events
33. JavaScript Project: Todo App
34. Call Stack and Execution Context
35. JavaScript is Single-Threaded
36. Callback Hell
37. Promises
38. Promise Chaining
39. Async and Await
40. APIs
41. JSON
42. AJAX and HTTP
43. Fetch API
44. Axios
45. API Activities and Projects
46. ES6 Additional Concepts
47. Important Coding Questions

---

# PART 1: JAVASCRIPT FUNDAMENTALS

## 1. Introduction to JavaScript

JavaScript is a programming language used to create dynamic and interactive websites.

### Three main technologies

- HTML – Structure
- CSS – Styling
- JavaScript – Behaviour and functionality

Example:

```javascript
console.log("Hello JavaScript!");
```

JavaScript can run in:
- Web browsers.
- Node.js.
- Browser developer console.

### JavaScript characteristics

- Dynamically typed.
- Single-threaded execution model.
- Supports object-oriented and functional programming.
- Case-sensitive.
- Supports asynchronous programming.
- Uses automatic garbage collection.

## 2. Using Console

The console helps display information and debug JavaScript programs.

```javascript
console.log("Hello");
console.error("Error occurred");
console.warn("Warning");
console.info("Information");
console.table([10, 20, 30]);
console.clear();
```

Important:

```javascript
console.log(10 + 20);  // 30
console.log("10" + 20); // "1020"
```

## 3. Variables

Variables store data.

### var

```javascript
var age = 20;

var age = 25; // Redeclaration allowed
age = 30;     // Reassignment allowed
```

### let

```javascript
let age = 20;

age = 25; // Allowed

// let age = 30; // Error in same scope
```

### const

```javascript
const PI = 3.14;

// PI = 5; // Error
```

A const variable must be initialized during declaration.

### Comparison

| Feature | var | let | const |
|---|---|---|---|
| Redeclaration | Yes | No | No |
| Reassignment | Yes | Yes | No |
| Scope | Function | Block | Block |
| Initialization required | No | No | Yes |
| Hoisted | Yes | Yes | Yes |

### Important: const with arrays and objects

```javascript
const arr = [10, 20];

arr.push(30); // Allowed

// arr = [40, 50]; // Error
```

The reference cannot be reassigned, but the contents can be modified.

## 4. Identifiers and Keywords

Identifiers are names given to variables, functions and objects.

### Rules

1. Can contain letters, digits, `_` and `$`.
2. Cannot start with a digit.
3. Cannot contain spaces.
4. Cannot use reserved keywords.
5. JavaScript is case-sensitive.

Valid:

```javascript
let name;
let userName;
let _age;
let $price;
let number123;
```

Invalid:

```javascript
// let 123name;
// let user name;
// let let;
```

### Keywords

Examples:

`var`, `let`, `const`, `if`, `else`, `for`, `while`, `function`, `return`, `class`, `new`, `this`, `try`, `catch`, `throw`, `switch`.

Keywords have predefined meanings in JavaScript.

---

# PART 2: DATA TYPES, NUMBERS AND OPERATORS

## 5. Data Types in JavaScript

Two major categories:

### A. Primitive Data Types

1. Number
2. String
3. Boolean
4. Undefined
5. Null
6. BigInt
7. Symbol

### B. Non-Primitive Data Types

1. Objects
2. Arrays
3. Functions

### typeof operator

```javascript
console.log(typeof 100);        // number
console.log(typeof "Hello");    // string
console.log(typeof true);       // boolean
console.log(typeof undefined);  // undefined
console.log(typeof null);       // object
console.log(typeof 100n);        // bigint
console.log(typeof []);          // object
console.log(typeof {});          // object
console.log(typeof function(){});// function
```

IMPORTANT: `typeof null` returns `"object"` because of a historical JavaScript behaviour.

## 6. Numbers in JavaScript

JavaScript uses one main Number type for integers and decimal numbers.

```javascript
let a = 10;
let b = 10.5;
let c = -20;
```

Useful methods:

```javascript
Number.isInteger(10);      // true
Number.isInteger(10.5);    // false

Number.isNaN(NaN);         // true

parseInt("100px");        // 100
parseFloat("10.56px");    // 10.56

(10.567).toFixed(2);      // "10.57"
```

### Number properties

```javascript
Number.MAX_VALUE
Number.MIN_VALUE
Number.MAX_SAFE_INTEGER
Number.MIN_SAFE_INTEGER
Number.POSITIVE_INFINITY
Number.NEGATIVE_INFINITY
```

## 7. NaN

NaN means Not a Number.

It represents an invalid numeric result.

```javascript
console.log("hello" - 5); // NaN
console.log(0 / 0);       // NaN
console.log(Math.sqrt(-1)); // NaN
```

Important:

```javascript
console.log(typeof NaN); // number

console.log(NaN === NaN); // false

console.log(Number.isNaN(NaN)); // true
```

NaN is not equal to itself.

## 8. Operators in JavaScript

### A. Arithmetic Operators

| Operator | Operation |
|---|---|
| + | Addition |
| - | Subtraction |
| * | Multiplication |
| / | Division |
| % | Remainder |
| ** | Exponentiation |
| ++ | Increment |
| -- | Decrement |

```javascript
console.log(10 + 5); // 15
console.log(10 - 5); // 5
console.log(10 * 5); // 50
console.log(10 / 5); // 2
console.log(10 % 3); // 1
console.log(2 ** 3); // 8
```

### B. Assignment Operators

```javascript
x = 10;
x += 5;  // x = x + 5
x -= 5;  // x = x - 5
x *= 2;  // x = x * 2
x /= 2;  // x = x / 2
x %= 3;  // x = x % 3
x **= 2; // x = x ** 2
```

### C. Comparison Operators

```javascript
5 == "5";   // true
5 === "5";  // false

5 != "5";   // false
5 !== "5";  // true

10 > 5;     // true
10 < 5;     // false
10 >= 10;   // true
10 <= 5;    // false
```

`==` checks equality after possible type conversion.

`===` checks value and type without type conversion.

Prefer `===` in most situations.

### D. Logical Operators

| Operator | Meaning |
|---|---|
| && | AND |
| \|\| | OR |
| ! | NOT |

```javascript
let age = 20;

console.log(age >= 18 && age <= 30); // true
console.log(age < 18 || age > 60);   // false
console.log(!(age > 18));            // false
```

### E. Unary Operators

Unary operators operate on one operand.

```javascript
let x = 10;

console.log(-x);  // -10
console.log(+x);  // 10
console.log(++x); // 11
console.log(--x); // 10
console.log(typeof x); // number
```

### Pre-increment vs Post-increment

```javascript
let x = 5;

console.log(x++); // 5
console.log(x);   // 6
```

Post-increment uses the old value first.

```javascript
let x = 5;

console.log(++x); // 6
console.log(x);   // 6
```

Pre-increment increases the value first.

### F. Ternary Operator

Short form of if-else.

Syntax:

```javascript
condition ? expression1 : expression2;
```

Example:

```javascript
let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);
```

### G. typeof and delete

```javascript
typeof "Hello"; // string

let obj = {name: "Ram", age: 20};

delete obj.age;

console.log(obj);
```

### H. Comparison for Non-Numbers

JavaScript can compare strings lexicographically.

```javascript
console.log("apple" < "banana"); // true
console.log("A" < "a");          // true
```

String comparison uses Unicode code units.

When comparing two strings, characters are compared from left to right.

Important:

```javascript
console.log("20" > "100"); // true
console.log(20 > 100);     // false
```

Why?

The first compares strings lexicographically; the second compares numbers.

## 9. Operator Precedence

Operator precedence determines which operation executes first.

| Priority | Operators |
|---|---|
| High | () |
| | ** |
| | !, unary +, unary - |
| | *, /, % |
| | +, - |
| | <, >, <=, >= |
| | ==, ===, !=, !== |
| | && |
| | \|\| |
| | ?? |
| Low | =, +=, -=, etc. |

Example:

```javascript
console.log(10 + 5 * 2);
```

Output: 20

Multiplication happens first.

```javascript
console.log((10 + 5) * 2);
```

Output: 30

Parentheses have higher precedence.

Exponentiation is right-associative:

```javascript
console.log(2 ** 3 ** 2);
```

Output: 512

Because:

```javascript
2 ** (3 ** 2)
```

## 10. Boolean in JavaScript

Boolean has only two values:

```javascript
true
false
```

### Truthy values

Examples:

```javascript
Boolean(1);       // true
Boolean("hello"); // true
Boolean([]);      // true
Boolean({});      // true
Boolean("0");     // true
```

### Falsy values

Remember these:

- false
- 0
- -0
- 0n
- ""
- null
- undefined
- NaN

Everything else is generally truthy.

IMPORTANT: Empty arrays and empty objects are truthy.

## 11. Null and Undefined

### Undefined

A variable declared but not assigned a value.

```javascript
let a;

console.log(a); // undefined
```

### Null

An intentional absence of a value.

```javascript
let user = null;
```

### Difference

| Undefined | Null |
|---|---|
| Usually means not assigned | Intentionally empty |
| Default value of uninitialized variables | Explicitly assigned |
| typeof = undefined | typeof = object |

## 12. TypeScript

TypeScript is a programming language developed by Microsoft.

It is a superset of JavaScript that adds static type checking.

JavaScript:

```javascript
let age = 20;
age = "hello";
```

TypeScript:

```typescript
let age: number = 20;

// age = "hello"; // Type error
```

Advantages:

- Detects many errors before execution.
- Supports type annotations.
- Better code organization.
- Useful for large projects.

TypeScript code is generally compiled/transformed into JavaScript before browser execution.

---

# PART 3: STRINGS

## 13. Strings in JavaScript

Strings represent text.

```javascript
let a = "Hello";
let b = 'World';
let c = `JavaScript`;
```

### String Indices

Strings use zero-based indexing.

```javascript
let str = "HELLO";
```

| Character | H | E | L | L | O |
|---|---|---|---|---|---|
| Index | 0 | 1 | 2 | 3 | 4 |

```javascript
console.log(str[0]); // H
console.log(str[1]); // E
console.log(str[4]); // O
console.log(str.length); // 5
```

Last character:

```javascript
str[str.length - 1];
```

Negative indexing:

```javascript
str.at(-1); // O
```

### Strings are Immutable

Strings cannot be modified directly.

```javascript
let str = "hello";

str[0] = "H";

console.log(str); // hello
```

Instead, create a new string:

```javascript
str = "H" + str.slice(1);

console.log(str); // Hello
```

## 14. Template Literals

Template literals use backticks.

They support:

1. Variable interpolation.
2. Expressions.
3. Multiline strings.

```javascript
let name = "Pradeep";
let age = 20;

console.log(`My name is ${name} and I am ${age} years old.`);
```

Expression:

```javascript
console.log(`Sum = ${10 + 20}`);
```

Multiline:

```javascript
let message = `
Hello
Welcome
JavaScript
`;
```

## 15. Important String Methods

Assume:

```javascript
let str = "JavaScript Programming";
```

### length

```javascript
str.length;
```

Returns the number of characters.

### toUpperCase()

```javascript
"hello".toUpperCase(); // HELLO
```

### toLowerCase()

```javascript
"HELLO".toLowerCase(); // hello
```

### trim()

Removes whitespace from both ends.

```javascript
let str = "   hello   ";

console.log(str.trim()); // "hello"
```

Related:

```javascript
str.trimStart();
str.trimEnd();
```

### indexOf()

Returns the first occurrence index.

```javascript
let str = "hello world";

console.log(str.indexOf("o")); // 4
console.log(str.indexOf("z")); // -1
```

### includes()

Checks whether a substring exists.

```javascript
console.log(str.includes("world")); // true
console.log(str.includes("Java"));  // false
```

### slice()

Extracts part of a string.

Syntax:

```javascript
str.slice(start, end);
```

End index is excluded.

```javascript
let str = "JavaScript";

console.log(str.slice(0, 4)); // Java
console.log(str.slice(4));    // Script
console.log(str.slice(-3));   // ipt
```

### replace()

Replaces the first matching occurrence.

```javascript
let str = "hello hello";

console.log(str.replace("hello", "hi"));
// hi hello
```

To replace all occurrences:

```javascript
str.replaceAll("hello", "hi");
```

### repeat()

Repeats a string.

```javascript
console.log("Hi ".repeat(3));
// Hi Hi Hi
```

### concat()

```javascript
let a = "Hello";
let b = "World";

console.log(a.concat(" ", b));
```

### startsWith() and endsWith()

```javascript
"JavaScript".startsWith("Java"); // true
"JavaScript".endsWith("Script"); // true
```

### charAt() and at()

```javascript
"Hello".charAt(1); // e
"Hello".at(-1);    // o
```

### Method Chaining

Calling multiple methods on the result of previous methods.

```javascript
let str = "  hello world  ";

let result = str.trim().toUpperCase();

console.log(result);
// HELLO WORLD
```

---

# PART 4: CONDITIONAL STATEMENTS

## 16. if, else if and else

```javascript
let age = 20;

if (age >= 18) {
    console.log("Eligible");
}
else {
    console.log("Not eligible");
}
```

### else if

```javascript
let marks = 85;

if (marks >= 90) {
    console.log("A");
}
else if (marks >= 75) {
    console.log("B");
}
else if (marks >= 50) {
    console.log("C");
}
else {
    console.log("Fail");
}
```

Only the first matching branch executes.

## 17. Nested if

```javascript
let age = 20;
let hasID = true;

if (age >= 18) {
    if (hasID) {
        console.log("Allowed");
    }
}
```

## 18. Switch Statements

Used when comparing one expression against multiple possible values.

```javascript
let day = 2;

switch(day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}
```

### Important

`break` prevents fall-through into the next case.

Without break, subsequent cases execute until a break or the end of switch.

Switch uses strict equality for case matching.

---

# PART 5: ALERTS, PROMPTS AND CONFIRM

## 19. Alert

Displays a message.

```javascript
alert("Welcome!");
```

Browser representation:

```text
┌──────────────────────────────┐
│  localhost says              │
│                              │
│  Welcome!                    │
│                              │
│                     [ OK ]   │
└──────────────────────────────┘
```

## 20. Prompt

Takes input from the user.

```javascript
let name = prompt("Enter your name");

console.log(name);
```

Browser representation:

```text
┌──────────────────────────────┐
│  localhost says              │
│                              │
│  Enter your name             │
│  ┌────────────────────────┐  │
│  │ Pradeep                │  │
│  └────────────────────────┘  │
│                              │
│       [Cancel]    [OK]       │
└──────────────────────────────┘
```

Important: `prompt()` returns a string or null if cancelled.

```javascript
let age = Number(prompt("Enter age"));

console.log(age);
```

## 21. Confirm

Asks the user to confirm an action.

```javascript
let answer = confirm("Are you sure?");

console.log(answer);
```

Returns:

- true if OK is selected.
- false if Cancel is selected.

These three functions are browser features, not Node.js console functions.

---

# PART 6: ARRAYS

## 22. What is an Array?

An array stores multiple values in a single variable.

```javascript
let marks = [90, 80, 70, 60];

console.log(marks);
```

### Visualizing Arrays

```text
Array: [10, 20, 30, 40]

Index:   0   1   2   3
Value:  10  20  30  40
```

Arrays use zero-based indexing.

```javascript
let arr = [10, 20, 30];

console.log(arr[0]); // 10
console.log(arr[2]); // 30
console.log(arr.length); // 3
```

## 23. Creating Arrays

```javascript
let a = [];
let b = [10, 20, 30];
let c = new Array(10, 20, 30);
```

Most commonly use array literals `[]`.

Arrays can contain mixed data types:

```javascript
let arr = [10, "Hello", true, null];
```

## 24. Arrays are Mutable

Unlike strings, arrays can be modified.

```javascript
let arr = [10, 20, 30];

arr[0] = 100;

console.log(arr);
// [100, 20, 30]
```

## 25. Important Array Methods

Assume:

```javascript
let arr = [10, 20, 30];
```

### push()

Adds elements at the end.

```javascript
arr.push(40);
```

Result: `[10, 20, 30, 40]`

### pop()

Removes the last element.

```javascript
arr.pop();
```

Result: `[10, 20]`

### unshift()

Adds elements at the beginning.

```javascript
arr.unshift(5);
```

Result: `[5, 10, 20, 30]`

### shift()

Removes the first element.

```javascript
arr.shift();
```

Result: `[20, 30]`

### indexOf()

```javascript
let arr = [10, 20, 30];

arr.indexOf(20); // 1
arr.indexOf(50); // -1
```

### includes()

```javascript
arr.includes(20); // true
arr.includes(50); // false
```

### concat()

Combines arrays and returns a new array.

```javascript
let a = [1, 2];
let b = [3, 4];

let c = a.concat(b);

console.log(c); // [1, 2, 3, 4]
```

### reverse()

Reverses an array in place.

```javascript
let arr = [1, 2, 3];

arr.reverse();

console.log(arr); // [3, 2, 1]
```

### slice()

Extracts a portion without modifying the original array.

```javascript
let arr = [10, 20, 30, 40, 50];

console.log(arr.slice(1, 4));
// [20, 30, 40]
```

Syntax:

```javascript
arr.slice(start, end);
```

End index excluded.

### splice()

Adds, removes or replaces elements in the original array.

Syntax:

```javascript
arr.splice(start, deleteCount, item1, item2);
```

Example:

```javascript
let arr = [10, 20, 30, 40];

arr.splice(1, 2);

console.log(arr);
// [10, 40]
```

Adding:

```javascript
let arr = [10, 30];

arr.splice(1, 0, 20);

console.log(arr);
// [10, 20, 30]
```

Replacing:

```javascript
let arr = [10, 20, 30];

arr.splice(1, 1, 100);

console.log(arr);
// [10, 100, 30]
```

### sort()

Sorts array elements.

```javascript
let arr = [40, 10, 30, 20];

arr.sort((a, b) => a - b);

console.log(arr);
// [10, 20, 30, 40]
```

Descending:

```javascript
arr.sort((a, b) => b - a);
```

IMPORTANT: Default sort converts elements to strings and sorts them lexicographically.

```javascript
[1, 10, 2].sort();
// [1, 10, 2]
```

## 26. Array References

Arrays are objects and are stored/accessed through references.

```javascript
let a = [10, 20];
let b = a;

b.push(30);

console.log(a);
// [10, 20, 30]
```

Both variables refer to the same array.

### Comparing arrays

```javascript
console.log([1, 2] === [1, 2]);
// false
```

Because they are different array objects.

### Copying an array

```javascript
let a = [10, 20];

let b = [...a];

b.push(30);

console.log(a); // [10, 20]
console.log(b); // [10, 20, 30]
```

This is a shallow copy.

## 27. Constant Arrays

```javascript
const arr = [10, 20, 30];

arr.push(40); // Allowed

// arr = [50, 60]; // Error
```

## 28. Nested Arrays

An array inside another array.

```javascript
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
```

Visualization:

```text
[ [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9] ]

matrix[0]    = [1, 2, 3]
matrix[0][0] = 1
matrix[1][2] = 6
matrix[2][1] = 8
```

Accessing:

```javascript
console.log(matrix[1][2]); // 6
```

---

# PART 7: LOOPS

## 29. for Loop

Used when the number of iterations is known or controlled by a condition.

Syntax:

```javascript
for(initialization; condition; update) {
    // Code
}
```

Example:

```javascript
for(let i = 0; i < 5; i++) {
    console.log(i);
}
```

Output:

```text
0
1
2
3
4
```

## 30. while Loop

```javascript
let i = 0;

while(i < 5) {
    console.log(i);
    i++;
}
```

The condition is checked before each iteration.

## 31. do-while Loop

Executes at least once.

```javascript
let i = 0;

do {
    console.log(i);
    i++;
} while(i < 5);
```

## 32. break and continue

### break

Stops the loop.

```javascript
for(let i = 0; i < 10; i++) {
    if(i === 5) {
        break;
    }

    console.log(i);
}
```

### continue

Skips the current iteration.

```javascript
for(let i = 0; i < 5; i++) {
    if(i === 2) {
        continue;
    }

    console.log(i);
}
```

## 33. Nested Loops

A loop inside another loop.

```javascript
for(let i = 1; i <= 3; i++) {

    for(let j = 1; j <= 3; j++) {
        console.log(i, j);
    }

}
```

Total iterations = 3 × 3 = 9.

## 34. Loops with Nested Arrays

```javascript
let matrix = [
    [1, 2],
    [3, 4],
    [5, 6]
];

for(let i = 0; i < matrix.length; i++) {

    for(let j = 0; j < matrix[i].length; j++) {

        console.log(matrix[i][j]);

    }
}
```

## 35. for...of Loop

Used to iterate over values of iterable objects.

```javascript
let arr = [10, 20, 30];

for(let value of arr) {
    console.log(value);
}
```

For strings:

```javascript
for(let ch of "HELLO") {
    console.log(ch);
}
```

For arrays of arrays:

```javascript
let matrix = [[1, 2], [3, 4]];

for(let row of matrix) {
    for(let value of row) {
        console.log(value);
    }
}
```

### for...in vs for...of

```javascript
let arr = [10, 20, 30];

for(let index in arr) {
    console.log(index);
}
// 0, 1, 2

for(let value of arr) {
    console.log(value);
}
// 10, 20, 30
```

`for...in` iterates over enumerable property keys.

`for...of` iterates over iterable values.

---

# PART 8: OBJECTS

## 36. Object Literals

An object stores data in key-value pairs.

```javascript
let student = {
    name: "Pradeep",
    age: 20,
    course: "B.Tech"
};
```

### Creating Object Literals

```javascript
let user = {
    username: "ram",
    password: "12345"
};
```

Keys are called properties.

Values can be strings, numbers, arrays, functions or other objects.

## 37. Creating a Post

```javascript
const post = {
    username: "Pradeep",
    content: "Learning JavaScript",
    likes: 100,
    reposts: 5,
    tags: ["coding", "javascript"]
};
```

## 38. Getting Values from Objects

### Dot notation

```javascript
console.log(post.username);
```

### Bracket notation

```javascript
console.log(post["content"]);
```

Useful when property names are dynamic:

```javascript
let property = "likes";

console.log(post[property]);
```

Conversion in getting values:

```javascript
let obj = {
    1: "One",
    2: "Two"
};

console.log(obj[1]);   // One
console.log(obj["1"]); // One
```

Object property keys are generally strings or symbols.

## 39. Adding and Updating Values

```javascript
let student = {
    name: "Ram"
};

// Add
student.age = 20;

// Update
student.name = "Sam";

// Delete
delete student.age;
```

## 40. Nested Objects

```javascript
let student = {
    name: "Ram",

    address: {
        city: "Bangalore",
        state: "Karnataka"
    }
};

console.log(student.address.city);
```

Optional chaining:

```javascript
console.log(student.address?.city);
```

Avoids an error if `address` is null or undefined.

## 41. Array of Objects

```javascript
let students = [
    {name: "Ram", marks: 90},
    {name: "Sam", marks: 80},
    {name: "Raj", marks: 70}
];

console.log(students[0].name);
console.log(students[1].marks);
```

Loop:

```javascript
for(let student of students) {
    console.log(student.name, student.marks);
}
```

## 42. Object Methods

Functions stored as object properties are called methods.

```javascript
let user = {
    name: "Ram",

    greet: function() {
        console.log("Hello");
    }
};

user.greet();
```

---

# PART 9: MATH OBJECT

## 43. Math Object

JavaScript provides the built-in Math object.

```javascript
Math.PI
Math.E
Math.abs(-10);       // 10
Math.pow(2, 3);      // 8
Math.sqrt(25);       // 5
Math.cbrt(27);       // 3
Math.max(10, 20, 30);// 30
Math.min(10, 20, 30);// 10
Math.round(4.6);     // 5
Math.floor(4.9);     // 4
Math.ceil(4.1);      // 5
Math.trunc(4.9);     // 4
```

## 44. Random Integers

`Math.random()` returns a decimal between 0 (inclusive) and 1 (exclusive).

Generate a random integer between 1 and 10:

```javascript
let num = Math.floor(Math.random() * 10) + 1;

console.log(num);
```

General formula for inclusive range min to max:

```javascript
Math.floor(Math.random() * (max - min + 1)) + min;
```

---

# PART 10: FUNCTIONS

## 45. What is a Function?

A function is a reusable block of code designed to perform a particular task.

### Function Declaration

```javascript
function greet() {
    console.log("Hello");
}

greet();
```

### Functions with Arguments

Parameters are variables defined in the function declaration.

Arguments are actual values passed during function invocation.

```javascript
function add(a, b) {
    console.log(a + b);
}

add(10, 20);
```

Here:
- a and b = parameters.
- 10 and 20 = arguments.

### Multiple Arguments

```javascript
function introduce(name, age, city) {
    console.log(name, age, city);
}

introduce("Ram", 20, "Bangalore");
```

## 46. Return Keyword

Returns a value from the function.

```javascript
function add(a, b) {
    return a + b;
}

let result = add(10, 20);

console.log(result); // 30
```

Important:

```javascript
function test() {
    console.log("Hello");
}

let result = test();

console.log(result);
```

Output:

```text
Hello
undefined
```

If no explicit return value is provided, the function returns undefined.

Return immediately ends the function.

```javascript
function check() {
    return 10;

    console.log("Hello"); // Never executes
}
```

## 47. Function Questions

### Question 1: Even or Odd

```javascript
function isEven(n) {
    return n % 2 === 0;
}

console.log(isEven(10)); // true
```

### Question 2: Find Maximum

```javascript
function maximum(a, b) {
    return a > b ? a : b;
}
```

### Question 3: Sum of Array

```javascript
function sum(arr) {
    let total = 0;

    for(let num of arr) {
        total += num;
    }

    return total;
}
```

## 48. Scope

Scope determines where a variable can be accessed.

### Global Scope

```javascript
let x = 10;

function test() {
    console.log(x);
}

test();
```

### Function Scope

```javascript
function test() {
    let x = 10;
}

console.log(x); // ReferenceError
```

### Block Scope

```javascript
{
    let x = 10;
    const y = 20;
}

console.log(x); // ReferenceError
```

Variables declared with `let` and `const` are block-scoped.

`var` is not block-scoped.

## 49. Lexical Scope

An inner function can access variables from its outer function.

```javascript
function outer() {
    let x = 10;

    function inner() {
        console.log(x);
    }

    inner();
}

outer();
```

Output: 10

This is lexical scoping.

### Closure

A closure occurs when a function retains access to variables from its outer lexical environment even after the outer function has finished executing.

```javascript
function counter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

let result = counter();

console.log(result()); // 1
console.log(result()); // 2
console.log(result()); // 3
```

## 50. Function Expressions

A function stored in a variable.

```javascript
const greet = function() {
    console.log("Hello");
};

greet();
```

## 51. Higher-Order Functions

A function that:

1. Accepts another function as an argument, OR
2. Returns another function.

Example:

```javascript
function greet() {
    return function() {
        console.log("Hello");
    };
}

let result = greet();

result();
```

Higher-order function accepting a function:

```javascript
function calculate(fn, a, b) {
    return fn(a, b);
}

function add(x, y) {
    return x + y;
}

console.log(calculate(add, 10, 20));
```

## 52. Methods

A method is a function associated with an object.

```javascript
let calculator = {
    add: function(a, b) {
        return a + b;
    }
};

console.log(calculator.add(10, 20));
```

## 53. this Keyword

In a regular method, `this` generally refers to the object used to call the method.

```javascript
let user = {
    name: "Pradeep",

    greet() {
        console.log(this.name);
    }
};

user.greet();
```

Output: Pradeep

IMPORTANT: The value of `this` depends on how a regular function is called.

## 54. try and catch

Used for handling runtime exceptions.

```javascript
try {
    let result = 10 / 0;

    console.log(result);
}
catch(error) {
    console.log(error.message);
}
```

Example:

```javascript
try {
    console.log(x);
}
catch(error) {
    console.log("Something went wrong");
}
```

### finally

Executes whether an exception occurs or not.

```javascript
try {
    console.log("Try");
}
catch(error) {
    console.log("Catch");
}
finally {
    console.log("Finally");
}
```

### throw

Manually generates an error.

```javascript
function checkAge(age) {
    if(age < 0) {
        throw new Error("Invalid age");
    }

    return age;
}
```

---

# PART 11: ARROW FUNCTIONS

## 55. Arrow Functions

Shorter syntax for writing functions.

Normal function:

```javascript
function add(a, b) {
    return a + b;
}
```

Arrow function:

```javascript
const add = (a, b) => {
    return a + b;
};
```

### Implicit Return

When an arrow function has one expression, curly braces and return can be omitted.

```javascript
const add = (a, b) => a + b;
```

Single parameter:

```javascript
const square = n => n * n;
```

No parameters:

```javascript
const greet = () => console.log("Hello");
```

Returning an object:

```javascript
const createUser = () => ({
    name: "Ram",
    age: 20
});
```

## 56. this with Arrow Functions

Arrow functions do not have their own `this`.

They inherit `this` from their surrounding lexical scope.

```javascript
let user = {
    name: "Ram",

    greet() {
        const show = () => {
            console.log(this.name);
        };

        show();
    }
};

user.greet();
```

Output: Ram

IMPORTANT: Arrow functions are not automatically interchangeable with regular methods.

## 57. setTimeout()

Executes a callback once after a specified delay.

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Hello");
}, 2000);

console.log("End");
```

Output:

```text
Start
End
Hello
```

The delay is approximately 2000 milliseconds, not a guaranteed exact execution time.

## 58. setInterval()

Repeatedly executes a callback after a specified interval.

```javascript
let id = setInterval(() => {
    console.log("Hello");
}, 1000);
```

Stop it:

```javascript
clearInterval(id);
```

Stop a timeout:

```javascript
clearTimeout(id);
```

---

# PART 12: ARRAY HIGHER-ORDER METHODS

These are extremely important for JavaScript coding questions.

## 59. forEach()

Executes a callback for every array element.

```javascript
let arr = [1, 2, 3];

arr.forEach((num) => {
    console.log(num);
});
```

Returns undefined.

## 60. map()

Creates a new array by transforming every element.

```javascript
let arr = [1, 2, 3];

let result = arr.map(num => num * 2);

console.log(result);
// [2, 4, 6]
```

Original array remains unchanged unless callback code separately modifies it.

## 61. filter()

Creates a new array containing elements that satisfy a condition.

```javascript
let arr = [1, 2, 3, 4, 5, 6];

let result = arr.filter(num => num % 2 === 0);

console.log(result);
// [2, 4, 6]
```

## 62. every()

Checks whether every element satisfies a condition.

```javascript
let arr = [2, 4, 6];

console.log(arr.every(num => num % 2 === 0));
// true
```

## 63. some()

Checks whether at least one element satisfies a condition.

```javascript
let arr = [1, 3, 4, 7];

console.log(arr.some(num => num % 2 === 0));
// true
```

## 64. find()

Returns the first element satisfying the condition.

```javascript
let arr = [10, 20, 30, 40];

console.log(arr.find(num => num > 20));
// 30
```

Returns undefined if no matching element exists.

## 65. findIndex()

Returns the index of the first matching element.

```javascript
let arr = [10, 20, 30];

console.log(arr.findIndex(num => num > 15));
// 1
```

## 66. reduce()

Reduces an array to a single accumulated result.

Syntax:

```javascript
arr.reduce((accumulator, currentValue) => {
    return updatedAccumulator;
}, initialValue);
```

Example:

```javascript
let arr = [1, 2, 3, 4];

let sum = arr.reduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log(sum); // 10
```

Visualizing:

```text
Initial accumulator = 0

Iteration 1: 0 + 1 = 1
Iteration 2: 1 + 2 = 3
Iteration 3: 3 + 3 = 6
Iteration 4: 6 + 4 = 10

Final result = 10
```

### Maximum in Array using reduce()

```javascript
let arr = [10, 50, 20, 80, 30];

let max = arr.reduce((acc, curr) => {
    return Math.max(acc, curr);
}, -Infinity);

console.log(max); // 80
```

### Other useful methods

```javascript
arr.flat();       // Flattens one level
arr.flat(2);      // Flattens two levels
arr.join("-");    // Joins array elements
arr.at(-1);       // Last element
Array.isArray(arr); // true
Array.from("hello"); // ["h","e","l","l","o"]
```

### Difference between important methods

| Method | Purpose | Return |
|---|---|---|
| forEach | Iterate | undefined |
| map | Transform | New array |
| filter | Select | New array |
| find | First matching element | Element |
| findIndex | First matching index | Index |
| some | At least one matches | Boolean |
| every | All match | Boolean |
| reduce | Accumulate | Single result |

---

# PART 13: DEFAULT PARAMETERS, SPREAD AND REST

## 67. Default Parameters

Provide default values when arguments are missing or undefined.

```javascript
function greet(name = "Guest") {
    console.log("Hello " + name);
}

greet();       // Hello Guest
greet("Ram");  // Hello Ram
```

Passing null does not activate the default.

```javascript
greet(null);
```

## 68. Spread Operator

Spread operator: `...`

Expands iterable elements or object properties.

### Spread in Array Literals

```javascript
let a = [1, 2, 3];

let b = [...a, 4, 5];

console.log(b);
// [1, 2, 3, 4, 5]
```

Copy:

```javascript
let copy = [...a];
```

Combine:

```javascript
let c = [...a, ...b];
```

### Spread with Strings

```javascript
let arr = [..."HELLO"];

console.log(arr);
// ["H", "E", "L", "L", "O"]
```

### Spread in Object Literals

```javascript
let user = {
    name: "Ram",
    age: 20
};

let newUser = {
    ...user,
    city: "Bangalore"
};
```

## 69. Rest Parameters

Collects multiple arguments into an array.

```javascript
function sum(...numbers) {

    let total = 0;

    for(let num of numbers) {
        total += num;
    }

    return total;
}

console.log(sum(10, 20, 30, 40));
```

Rest parameters must be the last parameter.

### Spread vs Rest

| Spread | Rest |
|---|---|
| Expands values | Collects values |
| Used when passing/copying | Used in function parameters and destructuring |

## 70. Destructuring

Extract values from arrays or objects.

### Array Destructuring

```javascript
let arr = [10, 20, 30];

let [a, b, c] = arr;

console.log(a, b, c);
```

Skip values:

```javascript
let [x, , z] = [10, 20, 30];

console.log(x, z);
// 10 30
```

### Object Destructuring

```javascript
let user = {
    name: "Ram",
    age: 20
};

let {name, age} = user;

console.log(name, age);
```

Rename:

```javascript
let {name: username} = user;

console.log(username);
```

Default value:

```javascript
let {city = "Bangalore"} = user;
```

### Function Parameter Destructuring

```javascript
function display({name, age}) {
    console.log(name, age);
}

display({name: "Ram", age: 20});
```

---

# PART 14: DOM (DOCUMENT OBJECT MODEL)

## 71. What is DOM?

DOM stands for Document Object Model.

When a browser loads HTML, it creates a tree-like representation of the document.

JavaScript uses the DOM to access and manipulate HTML elements.

Example HTML:

```html
<body>
    <h1>Hello</h1>
    <p>Welcome</p>
</body>
```

DOM visualization:

```text
Document
   |
   HTML
   |
   BODY
  /    \
 H1     P
 |      |
Hello  Welcome
```

## 72. Selecting Elements by ID

HTML:

```html
<h1 id="heading">Hello</h1>
```

JavaScript:

```javascript
let heading = document.getElementById("heading");

console.log(heading);
```

Returns the matching element or null.

## 73. Selecting Elements by Class Name

```html
<p class="text">Hello</p>
<p class="text">World</p>
```

```javascript
let elements = document.getElementsByClassName("text");
```

Returns a live HTMLCollection.

Access:

```javascript
elements[0];
elements.length;
```

## 74. Selecting Elements by Tag Name

```javascript
let paragraphs = document.getElementsByTagName("p");
```

Returns a live HTMLCollection.

## 75. querySelector()

Selects the first matching CSS selector.

```javascript
document.querySelector("#heading");
document.querySelector(".text");
document.querySelector("p");
```

## 76. querySelectorAll()

Selects all matching elements.

```javascript
let elements = document.querySelectorAll(".text");
```

Returns a static NodeList.

Loop:

```javascript
elements.forEach(element => {
    console.log(element);
});
```

### Difference

| Method | Returns |
|---|---|
| getElementById | Element |
| getElementsByClassName | Live HTMLCollection |
| getElementsByTagName | Live HTMLCollection |
| querySelector | First matching element |
| querySelectorAll | Static NodeList |

## 77. Setting Content

HTML:

```html
<h1 id="heading">Hello</h1>
```

JavaScript:

```javascript
let h1 = document.querySelector("#heading");

h1.innerText = "Welcome";
```

### innerText

Gets or sets rendered text.

### textContent

Gets or sets text content, including text in hidden descendants.

### innerHTML

Gets or sets HTML markup.

```javascript
h1.innerHTML = "<i>Hello</i>";
```

IMPORTANT: Do not insert untrusted user input directly using innerHTML because it can create security vulnerabilities.

## 78. Manipulating Attributes

HTML:

```html
<img id="photo" src="old.jpg" alt="Photo">
```

JavaScript:

```javascript
let img = document.querySelector("#photo");

img.getAttribute("src");

img.setAttribute("src", "new.jpg");

img.removeAttribute("alt");
```

Other examples:

```javascript
img.id = "newPhoto";
img.src = "image.jpg";
```

## 79. Manipulating Styles

```javascript
let h1 = document.querySelector("h1");

h1.style.color = "red";
h1.style.backgroundColor = "yellow";
h1.style.fontSize = "30px";
```

CSS property names written in JavaScript use camelCase.

## 80. classList Property

Used to manipulate CSS classes.

```javascript
let heading = document.querySelector("h1");

heading.classList.add("active");

heading.classList.remove("active");

heading.classList.toggle("active");

heading.classList.contains("active");
```

Other useful method:

```javascript
heading.classList.replace("old", "new");
```

## 81. Navigation on Page

DOM navigation means moving between related elements.

```javascript
let element = document.querySelector("p");

element.parentElement;

element.children;

element.childNodes;

element.firstElementChild;

element.lastElementChild;

element.nextElementSibling;

element.previousElementSibling;
```

Important distinction:

- `children` returns element children.
- `childNodes` includes text nodes and comments.
- `parentElement` returns the parent element.

## 82. Adding Elements on Page

### Step 1: Create an element

```javascript
let newElement = document.createElement("p");
```

### Step 2: Add content

```javascript
newElement.innerText = "New Paragraph";
```

### Step 3: Append

```javascript
document.body.appendChild(newElement);
```

Other methods:

```javascript
parent.append(element);
parent.prepend(element);
element.before(newElement);
element.after(newElement);
```

## 83. Removing Elements

```javascript
let element = document.querySelector("p");

element.remove();
```

Older approach:

```javascript
parent.removeChild(element);
```

---

# PART 15: DOM EVENTS

## 84. What are DOM Events?

Events are actions that happen in the browser.

Examples:

- Mouse clicks.
- Keyboard presses.
- Form submission.
- Page loading.
- Input changes.

## 85. Event Listeners

```javascript
let btn = document.querySelector("button");

btn.addEventListener("click", function() {
    console.log("Button clicked");
});
```

Syntax:

```javascript
element.addEventListener(eventName, callback);
```

Remove:

```javascript
function greet() {
    console.log("Hello");
}

btn.addEventListener("click", greet);

btn.removeEventListener("click", greet);
```

The same callback function reference must be used to remove the listener.

## 86. Mouse/Pointer Events

Important events:

```javascript
click
dblclick
mousedown
mouseup
mousemove
mouseenter
mouseleave
mouseover
mouseout
pointerdown
pointerup
pointermove
```

Example:

```javascript
btn.addEventListener("mouseenter", () => {
    console.log("Mouse entered");
});
```

## 87. Event Object

The browser passes an event object to the callback.

```javascript
btn.addEventListener("click", function(event) {
    console.log(event);
    console.log(event.target);
    console.log(event.type);
});
```

Useful properties:

- event.target
- event.currentTarget
- event.type
- event.key
- event.clientX
- event.clientY

## 88. this in Event Listeners

With a regular function:

```javascript
btn.addEventListener("click", function() {
    console.log(this);
});
```

In this case, `this` refers to the element on which the listener was registered.

With an arrow function, `this` is inherited from the surrounding scope.

Use `event.currentTarget` when you want the element to which the listener is attached.

## 89. Keyboard Events

Important events:

```javascript
keydown
keyup
```

Example:

```javascript
document.addEventListener("keydown", function(event) {

    console.log(event.key);
    console.log(event.code);

});
```

Example: detect Enter.

```javascript
document.addEventListener("keydown", function(event) {

    if(event.key === "Enter") {
        console.log("Enter pressed");
    }

});
```

## 90. Form Events

Important events:

- submit
- input
- change
- focus
- blur

HTML:

```html
<form id="myForm">
    <input id="username">
    <button type="submit">Submit</button>
</form>
```

JavaScript:

```javascript
let form = document.querySelector("#myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    console.log("Form submitted");

});
```

`preventDefault()` stops the browser's default action, such as normal form navigation.

## 91. Extracting Form Data

```javascript
let form = document.querySelector("form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.querySelector("#username").value;

    console.log(username);

});
```

Using FormData:

```javascript
let formData = new FormData(form);

let username = formData.get("username");
```

The input needs a matching `name` attribute.

## 92. Event Bubbling

When an event occurs on a child element, it can propagate upward through its ancestors.

```javascript
parent.addEventListener("click", () => {
    console.log("Parent clicked");
});

child.addEventListener("click", () => {
    console.log("Child clicked");
});
```

Clicking the child usually triggers the child's handler first, then the parent's handler.

Stop propagation:

```javascript
event.stopPropagation();
```

## 93. Event Delegation

Instead of attaching listeners to many child elements, attach one listener to their parent.

```javascript
let list = document.querySelector("ul");

list.addEventListener("click", function(event) {

    if(event.target.tagName === "LI") {
        console.log(event.target.innerText);
    }

});
```

Useful for dynamically created elements.

---

# PART 16: PROJECT 1 – TODO APP (ONLY JAVASCRIPT)

### HTML

```html
<h1>Todo App</h1>

<input id="taskInput" placeholder="Enter task">

<button id="addBtn">Add Task</button>

<ul id="taskList"></ul>
```

### JavaScript

```javascript
let input = document.querySelector("#taskInput");
let addBtn = document.querySelector("#addBtn");
let taskList = document.querySelector("#taskList");

addBtn.addEventListener("click", function() {

    let task = input.value.trim();

    if(task === "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerText = task;

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", function() {
        li.remove();
    });

    li.append(deleteBtn);

    taskList.append(li);

    input.value = "";

});
```

### Features

- Add tasks.
- Prevent empty tasks.
- Delete tasks.
- Dynamically create HTML elements.

### Additional challenges

1. Add an Edit button.
2. Add a completed checkbox.
3. Add a task counter.
4. Add a Clear All button.
5. Save tasks in localStorage.

---

# PART 17: JAVASCRIPT EXECUTION

## 94. Execution Context

An execution context is the environment in which JavaScript code executes.

Two important phases:

### Creation Phase

- Creates the lexical environment.
- Sets up variable and function bindings.
- Handles hoisting.

### Execution Phase

- Executes statements.
- Assigns values.
- Calls functions.

JavaScript creates a global execution context when the script starts.

Function calls create their own function execution contexts.

## 95. Hoisting

Hoisting describes how declarations are processed before code execution.

### var

```javascript
console.log(a);

var a = 10;
```

Output:

```text
undefined
```

Conceptually, the declaration is processed before execution, but the assignment remains at its original location.

### let and const

```javascript
console.log(a);

let a = 10;
```

ReferenceError.

They are hoisted but remain inaccessible during the Temporal Dead Zone.

### Function Declaration

```javascript
greet();

function greet() {
    console.log("Hello");
}
```

Works because function declarations are available before their position in the source code during execution setup.

### Function Expression

```javascript
// greet(); // TypeError or ReferenceError depending on declaration

var greet = function() {
    console.log("Hello");
};
```

The function value is not available before assignment.

## 96. Temporal Dead Zone (TDZ)

The period between entering a scope and initializing a `let` or `const` binding.

```javascript
{
    // TDZ begins

    let x = 10;

    // TDZ ends
}
```

Accessing x before initialization results in ReferenceError.

## 97. Call Stack

The call stack tracks active function calls.

Example:

```javascript
function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.log("Hello");
}

first();
```

Visualization:

```text
first()
   |
second()
   |
third()
   |
console.log()
```

Functions are pushed onto the stack when called and popped when they finish.

## 98. Breakpoints

Breakpoints pause code execution at a selected line.

In Chrome:

1. Open Developer Tools.
2. Select Sources.
3. Open your JavaScript file.
4. Click the line number.
5. Refresh or execute the code.
6. Inspect variables and the call stack.

In VS Code, use the Run and Debug panel and click beside a line number to set a breakpoint.

## 99. JavaScript is Single-Threaded

JavaScript executes normal synchronous code on one main call stack.

However, browsers and Node.js provide facilities for asynchronous operations.

Important concepts:

- Call Stack
- Web APIs / Runtime APIs
- Callback Queue (task queue)
- Microtask Queue
- Event Loop

### Event Loop

The event loop coordinates when queued callbacks can execute.

Simplified example:

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
```

Output:

```text
Start
End
Promise
Timeout
```

Why?

1. Synchronous code executes first.
2. Promise callbacks enter the microtask queue.
3. Timer callbacks enter the task queue.
4. Microtasks are processed before the next timer task.

---

# PART 18: CALLBACK HELL AND PROMISES

## 100. Callback

A callback is a function passed to another function to be executed later or during its execution.

```javascript
function greet(name, callback) {

    console.log("Hello " + name);

    callback();
}

function done() {
    console.log("Finished");
}

greet("Ram", done);
```

## 101. Callback Hell

Callback hell happens when callbacks are deeply nested, making code difficult to understand and maintain.

Example:

```javascript
function first(callback) {

    setTimeout(() => {

        console.log("First");

        callback();

    }, 1000);
}

function second(callback) {

    setTimeout(() => {

        console.log("Second");

        callback();

    }, 1000);
}

function third() {

    setTimeout(() => {

        console.log("Third");

    }, 1000);
}

first(() => {
    second(() => {
        third();
    });
});
```

This is sometimes called the pyramid of doom.

Promises provide a cleaner way to organize asynchronous operations.

## 102. Promises

A Promise represents the eventual completion or failure of an asynchronous operation.

Three states:

1. Pending
2. Fulfilled
3. Rejected

### Creating a Promise

```javascript
let promise = new Promise((resolve, reject) => {

    let success = true;

    if(success) {
        resolve("Success");
    }
    else {
        reject("Failed");
    }

});
```

`resolve()` fulfills the promise.

`reject()` rejects the promise.

## 103. then() and catch()

### then()

Handles fulfilled promises.

```javascript
promise.then((result) => {
    console.log(result);
});
```

### catch()

Handles rejected promises.

```javascript
promise.catch((error) => {
    console.log(error);
});
```

### finally()

Runs after settlement, regardless of fulfillment or rejection.

```javascript
promise.finally(() => {
    console.log("Completed");
});
```

## 104. Promise Chaining

Promises allow sequential asynchronous operations.

```javascript
Promise.resolve(10)

.then(result => {
    console.log(result);

    return result * 2;
})

.then(result => {
    console.log(result);

    return result + 5;
})

.then(result => {
    console.log(result);
})

.catch(error => {
    console.log(error);
});
```

Output:

```text
10
20
25
```

IMPORTANT: Return the next value or Promise from a `.then()` callback when you want the next step to receive it.

## 105. Results and Errors in Promises

```javascript
function getData() {

    return new Promise((resolve, reject) => {

        let success = false;

        if(success) {
            resolve("Data received");
        }
        else {
            reject(new Error("Data failed"));
        }

    });

}

getData()
.then(data => console.log(data))
.catch(error => console.log(error.message));
```

## 106. Promise.all()

Waits for all promises to fulfill.

```javascript
Promise.all([
    Promise.resolve(10),
    Promise.resolve(20),
    Promise.resolve(30)
])
.then(result => console.log(result));
```

If any input promise rejects, Promise.all rejects.

Other important methods:

```javascript
Promise.allSettled();
Promise.race();
Promise.any();
```

- all: All must fulfill.
- allSettled: Waits for all to settle.
- race: First settled promise wins.
- any: First fulfilled promise wins; rejects if all reject.

---

# PART 19: ASYNC AND AWAIT

## 107. Async Functions

An async function always returns a Promise.

```javascript
async function greet() {
    return "Hello";
}

greet().then(result => console.log(result));
```

## 108. Await Keyword

`await` pauses the surrounding async function until the Promise settles.

```javascript
function getData() {

    return new Promise(resolve => {

        setTimeout(() => {
            resolve("Data received");
        }, 2000);

    });

}

async function display() {

    let result = await getData();

    console.log(result);

}

display();
```

IMPORTANT: Await does not block the entire JavaScript runtime.

## 109. Handling Rejections

Use try-catch with async-await.

```javascript
async function getData() {

    try {

        let result = await fetchData();

        console.log(result);

    }
    catch(error) {

        console.log(error.message);

    }

}
```

---

# PART 20: API, AJAX AND JSON

## 110. What is an API?

API stands for Application Programming Interface.

An API allows different software applications to communicate.

Example:

A weather application requests weather information from a weather API.

```text
Your Application
       |
       | API Request
       |
     Server
       |
       | API Response
       |
Your Application
```

## 111. What is JSON?

JSON stands for JavaScript Object Notation.

It is a lightweight format for exchanging data.

Example:

```json
{
    "name": "Pradeep",
    "age": 20,
    "city": "Bangalore"
}
```

JSON supports:

- Strings
- Numbers
- Booleans
- Null
- Arrays
- Objects

JSON does not support functions or undefined values.

### JSON.stringify()

Converts JavaScript data into a JSON string.

```javascript
let user = {
    name: "Ram",
    age: 20
};

let jsonData = JSON.stringify(user);

console.log(jsonData);
```

### JSON.parse()

Converts a valid JSON string into JavaScript data.

```javascript
let data = '{"name":"Ram","age":20}';

let obj = JSON.parse(data);

console.log(obj.name);
```

## 112. What is AJAX?

AJAX stands for Asynchronous JavaScript and XML.

It refers to techniques for communicating with a server asynchronously without requiring a full page reload.

Modern applications commonly use JSON instead of XML.

## 113. HTTP Methods / Verbs

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create or submit data |
| PUT | Replace a resource |
| PATCH | Partially update a resource |
| DELETE | Delete a resource |

Example:

```text
GET /users
POST /users
PUT /users/1
PATCH /users/1
DELETE /users/1
```

## 114. HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 301 | Moved Permanently |
| 302 | Found |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 405 | Method Not Allowed |
| 429 | Too Many Requests |
| 500 | Internal Server Error |
| 502 | Bad Gateway |
| 503 | Service Unavailable |

Remember:

- 1xx – Informational
- 2xx – Success
- 3xx – Redirection
- 4xx – Client errors
- 5xx – Server errors

## 115. Adding Information in URLs

A URL can contain:

- Path parameters
- Query parameters
- Fragments

Example:

```text
https://example.com/users/10?name=Ram&age=20
```

Here:

- `/users/10` = Path
- `name=Ram` = Query parameter
- `age=20` = Query parameter

### URLSearchParams

```javascript
let params = new URLSearchParams({
    name: "Ram",
    age: 20
});

console.log(params.toString());
```

Output:

```text
name=Ram&age=20
```

## 116. HTTP Headers

Headers provide additional information about a request or response.

Examples:

```text
Content-Type: application/json
Accept: application/json
Authorization: Bearer token
```

Common request headers:

- Content-Type
- Accept
- Authorization
- User-Agent

---

# PART 21: FETCH API

## 117. First API Request

Fetch is a built-in browser API used to make HTTP requests.

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.log(error));
```

### Understanding the process

Step 1:

```javascript
fetch(url)
```

Sends a request and returns a Promise.

Step 2:

```javascript
response.json()
```

Reads and parses the response body as JSON and returns a Promise.

Step 3:

```javascript
.then(data => console.log(data))
```

Receives the parsed data.

## 118. Fetch with Async-Await

```javascript
async function getUsers() {

    try {

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if(!response.ok) {
            throw new Error("Request failed");
        }

        let data = await response.json();

        console.log(data);

    }
    catch(error) {

        console.log(error.message);

    }

}

getUsers();
```

IMPORTANT: Fetch generally does not reject just because the server returns an HTTP error status such as 404 or 500. Check `response.ok`.

## 119. Sending Information with POST

```javascript
async function createPost() {

    let response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: "Hello",
                body: "Learning JavaScript",
                userId: 1
            })
        }
    );

    let data = await response.json();

    console.log(data);

}

createPost();
```

---

# PART 22: AXIOS

## 120. What is Axios?

Axios is a popular third-party HTTP client.

It simplifies making HTTP requests.

It must be installed or included in your project.

Example using a CDN in HTML:

```html
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
```

### GET Request

```javascript
async function getUsers() {

    try {

        let response = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
        );

        console.log(response.data);

    }
    catch(error) {

        console.log(error.message);

    }

}

getUsers();
```

IMPORTANT:

With Fetch:

```javascript
let data = await response.json();
```

With Axios:

```javascript
let data = response.data;
```

Axios automatically parses JSON responses.

## 121. POST Request Using Axios

```javascript
async function createPost() {

    try {

        let response = await axios.post(
            "https://jsonplaceholder.typicode.com/posts",
            {
                title: "Hello",
                body: "Learning JS",
                userId: 1
            }
        );

        console.log(response.data);

    }
    catch(error) {

        console.log(error.message);

    }

}

createPost();
```

## 122. Sending Headers with API Requests

```javascript
axios.get("https://example.com/api", {

    headers: {
        Authorization: "Bearer YOUR_TOKEN",
        Accept: "application/json"
    }

});
```

Never expose private API keys or secret tokens in publicly distributed frontend code.

## 123. Dog Pictures API Activity

Example API:

```text
https://dog.ceo/api/breeds/image/random
```

JavaScript:

```javascript
async function getDog() {

    try {

        let response = await fetch(
            "https://dog.ceo/api/breeds/image/random"
        );

        let data = await response.json();

        console.log(data.message);

        let img = document.createElement("img");

        img.src = data.message;
        img.width = 300;

        document.body.append(img);

    }
    catch(error) {

        console.log(error.message);

    }

}

getDog();
```

## 124. Activity Using Query Strings

Example:

```javascript
let params = new URLSearchParams({
    q: "JavaScript",
    page: 1
});

let url = `https://example.com/search?${params}`;

console.log(url);
```

---

# PART 23: IMPORTANT ADDITIONAL TOPICS

These are useful additions to make your JavaScript knowledge more complete.

## 125. Short-Circuit Evaluation

Logical operators can return values, not only true or false.

### AND

```javascript
console.log(0 && 10);       // 0
console.log("Hello" && 10); // 10
```

Returns the first falsy operand, or the last operand if all are truthy.

### OR

```javascript
console.log(0 || 10);       // 10
console.log("Hello" || 10); // Hello
```

Returns the first truthy operand, or the last operand if all are falsy.

## 126. Nullish Coalescing Operator

`??` returns the right-hand value only when the left-hand value is null or undefined.

```javascript
let name = null;

console.log(name ?? "Guest");
// Guest
```

Difference:

```javascript
console.log(0 || 10); // 10
console.log(0 ?? 10); // 0
```

## 127. Optional Chaining

Avoids errors when accessing properties of null or undefined.

```javascript
let user = {};

console.log(user.address?.city);
```

Output: undefined.

## 128. Array flat()

Flattens nested arrays.

```javascript
let arr = [1, [2, 3], [4, 5]];

console.log(arr.flat());
```

Output:

```text
[1, 2, 3, 4, 5]
```

## 129. localStorage

Stores data in the browser across sessions, until cleared.

```javascript
localStorage.setItem("name", "Pradeep");

let name = localStorage.getItem("name");

console.log(name);

localStorage.removeItem("name");

localStorage.clear();
```

Objects:

```javascript
let user = {
    name: "Ram",
    age: 20
};

localStorage.setItem("user", JSON.stringify(user));

let data = JSON.parse(localStorage.getItem("user"));
```

Only strings are stored directly, so objects are usually serialized.

## 130. sessionStorage

Stores data for the current browser tab's page session.

```javascript
sessionStorage.setItem("name", "Ram");

sessionStorage.getItem("name");

sessionStorage.removeItem("name");

sessionStorage.clear();
```

### localStorage vs sessionStorage

| localStorage | sessionStorage |
|---|---|
| Persists across browser sessions | Usually lasts for the tab's page session |
| Shared by same-origin tabs | Separate per tab |
| Stores strings | Stores strings |

## 131. ES6 Modules

Modules help organize JavaScript code into separate files.

### math.js

```javascript
export function add(a, b) {
    return a + b;
}

export const PI = 3.14;
```

### app.js

```javascript
import {add, PI} from "./math.js";

console.log(add(10, 20));
console.log(PI);
```

HTML:

```html
<script type="module" src="app.js"></script>
```

Default export:

```javascript
export default function greet() {
    console.log("Hello");
}
```

Import:

```javascript
import greet from "./greet.js";
```

---

# PART 24: IMPORTANT JAVASCRIPT CODING QUESTIONS

Practise these questions without looking at the solutions first.

## A. Basic JavaScript

1. Check whether a number is even or odd.
2. Find the largest of three numbers.
3. Check whether a year is a leap year.
4. Reverse a number.
5. Find the sum of digits.
6. Check whether a number is a palindrome.
7. Find the factorial of a number.
8. Check whether a number is prime.
9. Print all prime numbers in a range.
10. Generate a multiplication table.

## B. String Questions

11. Reverse a string.
12. Check whether a string is a palindrome.
13. Count vowels and consonants.
14. Count the frequency of each character.
15. Find the first non-repeating character.
16. Find the first repeating character.
17. Check whether two strings are anagrams.
18. Remove duplicate characters.
19. Find the longest word in a sentence.
20. Capitalize the first letter of every word.
21. Count the number of words.
22. Reverse every word in a sentence.
23. Find the longest substring without repeating characters.
24. Check whether one string is a rotation of another.
25. Find the most frequent character.

## C. Array Questions

26. Find the maximum element.
27. Find the minimum element.
28. Find the second-largest element.
29. Find the second-smallest element.
30. Reverse an array without using reverse().
31. Remove duplicates.
32. Find duplicate elements.
33. Find the missing number from 1 to n.
34. Find the frequency of every element.
35. Move all zeros to the end.
36. Rotate an array by k positions.
37. Merge two sorted arrays.
38. Find the intersection of two arrays.
39. Find the union of two arrays.
40. Find two elements whose sum equals a target.
41. Find the maximum subarray sum.
42. Find the majority element.
43. Find the longest consecutive sequence.
44. Find the product of array elements except self.
45. Find the maximum product subarray.
46. Flatten a nested array.
47. Chunk an array into smaller arrays.
48. Find pairs with a given difference.
49. Sort an array without using sort().
50. Find the first missing positive integer.

## D. Object Questions

51. Count the number of properties in an object.
52. Merge two objects.
53. Find a property dynamically.
54. Convert an object into an array.
55. Group an array of objects by a property.
56. Find the student with the highest marks.
57. Count the frequency of words using an object.
58. Create a deep copy of an object.
59. Compare two objects.
60. Extract selected properties using destructuring.

## E. Functions and Higher-Order Functions

61. Create a calculator using functions.
62. Create a counter using closures.
63. Implement your own map().
64. Implement your own filter().
65. Implement your own reduce().
66. Find maximum using reduce().
67. Create a function that returns another function.
68. Create a function that accepts another function.
69. Create a function to memoize results.
70. Implement currying.

## F. DOM Questions

71. Change the background colour when a button is clicked.
72. Create a counter application.
73. Create a character counter.
74. Create a live clock.
75. Create a password visibility toggle.
76. Create a dropdown menu.
77. Create a dynamic list.
78. Create a form validation system.
79. Create a calculator.
80. Create a digital stopwatch.
81. Create a keyboard-controlled application.
82. Implement event delegation.
83. Create a tabs interface.
84. Create an accordion.
85. Create a modal popup.

## G. Asynchronous JavaScript and APIs

86. Create a Promise that resolves after 2 seconds.
87. Create a Promise that rejects.
88. Implement Promise chaining.
89. Execute three promises using Promise.all().
90. Convert a callback-based function into a Promise.
91. Fetch users from an API.
92. Fetch random dog images.
93. Display API data in HTML.
94. Handle API errors.
95. Send a POST request using Fetch.
96. Perform the same request using Axios.
97. Implement a search application using query parameters.
98. Create a weather application using an API.
99. Create a pagination system.
100. Create a search application with debouncing.

---

# PART 25: TRICKY OUTPUT-BASED QUESTIONS

These are particularly important for Scalar JavaScript examinations.

### Q1

```javascript
console.log(typeof NaN);
```

Answer: `number`

### Q2

```javascript
console.log(10 + "20" + 30);
```

Answer: `"102030"`

### Q3

```javascript
console.log(10 + 20 + "30");
```

Answer: `"3030"`

### Q4

```javascript
console.log(1 == true);
console.log(1 === true);
```

Answer:

```text
true
false
```

### Q5

```javascript
let x = 10;

console.log(x++ + ++x);
```

Answer: 22

Explanation:

- x++ returns 10, then x becomes 11.
- ++x changes x to 12 and returns 12.
- 10 + 12 = 22.

### Q6

```javascript
console.log([] == false);
```

Answer: true.

### Q7

```javascript
console.log([] === false);
```

Answer: false.

### Q8

```javascript
let arr = [1, 2, 3];

let b = arr;

b.push(4);

console.log(arr);
```

Answer: `[1, 2, 3, 4]`

### Q9

```javascript
console.log("5" - 2);
console.log("5" + 2);
```

Answer:

```text
3
52
```

### Q10

```javascript
console.log(Boolean("false"));
console.log(Boolean(""));
```

Answer:

```text
true
false
```

### Q11

```javascript
let arr = [1, 2, 3];

console.log(arr.slice(1));
console.log(arr.splice(1, 1));

console.log(arr);
```

Answer:

```text
[2, 3]
[2]
[1, 3]
```

### Q12

```javascript
let x = 10;

function test() {
    let x = 20;
    console.log(x);
}

test();

console.log(x);
```

Answer:

```text
20
10
```

### Q13

```javascript
console.log(2 ** 3 ** 2);
```

Answer: 512.

### Q14

```javascript
let a = [1, 2, 3];

console.log(a.map(x => x * 2));
console.log(a);
```

Answer:

```text
[2, 4, 6]
[1, 2, 3]
```

### Q15

```javascript
let result = [1, 2, 3].filter(x => x > 5);

console.log(result);
```

Answer: `[]`

---

# FINAL QUICK REVISION CHECKLIST

Use this checklist to track your preparation.

## JavaScript Fundamentals

- [ ] Introduction and console
- [ ] var, let and const
- [ ] Identifiers and keywords
- [ ] Primitive and non-primitive types
- [ ] Number and NaN
- [ ] Boolean, null and undefined
- [ ] Type conversion and coercion
- [ ] Operators and precedence
- [ ] Unary operators
- [ ] Strings and string indices
- [ ] Template literals
- [ ] String methods
- [ ] Conditional statements
- [ ] Switch statements
- [ ] Alert, prompt and confirm

## Arrays and Loops

- [ ] Array creation and visualization
- [ ] Mutability and references
- [ ] Array methods
- [ ] slice vs splice
- [ ] sort and reverse
- [ ] Nested arrays
- [ ] for, while and do-while
- [ ] Nested loops
- [ ] for...of and for...in
- [ ] Todo application

## Objects and Functions

- [ ] Object literals
- [ ] Nested objects
- [ ] Array of objects
- [ ] Math object
- [ ] Function declarations and expressions
- [ ] Arguments and parameters
- [ ] Return keyword
- [ ] Scope and lexical scope
- [ ] Closures
- [ ] Higher-order functions
- [ ] Arrow functions
- [ ] this keyword
- [ ] try-catch
- [ ] Timers
- [ ] map, filter, reduce
- [ ] every, some, find
- [ ] Spread and rest
- [ ] Destructuring

## DOM

- [ ] DOM tree
- [ ] Element selection
- [ ] innerText, textContent and innerHTML
- [ ] Attributes and styles
- [ ] classList
- [ ] DOM navigation
- [ ] Creating and removing elements
- [ ] Mouse and keyboard events
- [ ] Event listeners
- [ ] Form events
- [ ] Event bubbling and delegation
- [ ] DOM project

## Asynchronous JavaScript

- [ ] Execution context
- [ ] Hoisting and TDZ
- [ ] Call stack
- [ ] Single-threaded execution
- [ ] Event loop
- [ ] Callback hell
- [ ] Promises
- [ ] then, catch and finally
- [ ] Promise chaining
- [ ] Promise.all and related methods
- [ ] Async and await
- [ ] Error handling

## APIs and Advanced Topics

- [ ] APIs
- [ ] JSON
- [ ] AJAX
- [ ] HTTP methods
- [ ] Status codes
- [ ] Query parameters
- [ ] Headers
- [ ] Fetch
- [ ] Axios
- [ ] API error handling
- [ ] localStorage and sessionStorage
- [ ] ES6 modules

---

# MY RECOMMENDED PROJECTS

Build these projects to test whether you actually understand JavaScript.

1. Todo App – DOM, events, arrays.
2. Calculator – Functions, conditions, DOM.
3. Quiz Application – Arrays, objects, events.
4. Expense Tracker – Objects, arrays, localStorage.
5. Weather Application – Fetch, async-await, APIs.
6. Random Dog Image Generator – API, DOM.
7. Movie Search Application – Axios, APIs, query parameters.
8. Notes Application – DOM, localStorage, CRUD.
9. Password Generator – Strings, arrays, Math.
10. E-commerce Product Filter – Objects, arrays, map, filter and reduce.

---

**FINAL ADVICE**

Do not just read these notes. For every topic, open VS Code and write at least 3–5 programs yourself.

Your goal should be to understand:

1. What the code does.
2. Why it works.
3. What happens when the input changes.
4. What happens in edge cases.
5. How to solve the same problem without depending on built-in methods.

These notes are your main JavaScript revision reference. They cover your listed syllabus along with the important additions needed for stronger JavaScript fundamentals.






*/
