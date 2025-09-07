// 🚀 Assignment: Mastering JavaScript Fundamentals
// ==============================================
// This script covers all four parts of the assignment with clear comments and organization.

// 🎯 Part 1: Mastering JavaScript Basics
// --------------------------------------
// Variable declarations, data types, operators, and conditionals
let userName = "Alice"; // You can change this value or prompt for input
let userAge = 20;
let isStudent = true;

// Conditional logic
let basicsOutput = document.getElementById('basics-output');
if (userAge >= 18 && isStudent) {
    basicsOutput.textContent = `Welcome, ${userName}! You are an adult student.`;
} else if (userAge >= 18) {
    basicsOutput.textContent = `Hello, ${userName}. You are an adult.`;
} else {
    basicsOutput.textContent = `Hi, ${userName}. You are under 18.`;
}

// ❤️ Part 2: JavaScript Functions — The Heart of Reusability
// ----------------------------------------------------------
// Function 1: Greet the user
function greetUser(name) {
    return `Hello, ${name}! Have a great day!`;
}
// Function 2: Calculate the sum of two numbers
function calculateSum(a, b) {
    return a + b;
}
// Event listeners for function buttons
const greetBtn = document.getElementById('greetBtn');
const sumBtn = document.getElementById('sumBtn');
const functionsOutput = document.getElementById('functions-output');

greetBtn.addEventListener('click', function() {
    functionsOutput.textContent = greetUser(userName);
});

sumBtn.addEventListener('click', function() {
    let sum = calculateSum(7, 13); // Example values
    functionsOutput.textContent = `The sum of 7 and 13 is ${sum}.`;
});

// 🔁 Part 3: JavaScript Loops — Embrace the Power of Repetition!
// -------------------------------------------------------------
// Example 1: Loop through an array and display items
const showArrayBtn = document.getElementById('showArrayBtn');
const countdownBtn = document.getElementById('countdownBtn');
const loopsOutput = document.getElementById('loops-output');

const fruits = ["Apple", "Banana", "Cherry", "Date"];

showArrayBtn.addEventListener('click', function() {
    let list = "Fruits: ";
    for (let i = 0; i < fruits.length; i++) {
        list += fruits[i];
        if (i < fruits.length - 1) list += ", ";
    }
    loopsOutput.textContent = list;
});

// Example 2: Countdown using a while loop
countdownBtn.addEventListener('click', function() {
    let count = 5;
    let result = "Countdown: ";
    while (count > 0) {
        result += count + " ";
        count--;
    }
    result += "Blast off!";
    loopsOutput.textContent = result;
});

// 🌐 Part 4: Mastering the DOM with JavaScript
// --------------------------------------------
// 1. Change text content
const changeTextBtn = document.getElementById('changeTextBtn');
const domText = document.getElementById('domText');
changeTextBtn.addEventListener('click', function() {
    domText.textContent = "The text has been changed!";
});
// 2. Toggle a class for highlighting
const toggleClassBtn = document.getElementById('toggleClassBtn');
toggleClassBtn.addEventListener('click', function() {
    domText.classList.toggle('highlight');
});
// 3. Add a new list item dynamically
const addItemBtn = document.getElementById('addItemBtn');
const domList = document.getElementById('domList');
addItemBtn.addEventListener('click', function() {
    const newItem = document.createElement('li');
    newItem.textContent = `Item ${domList.children.length + 1}`;
    domList.appendChild(newItem);
});

// End of Assignment
