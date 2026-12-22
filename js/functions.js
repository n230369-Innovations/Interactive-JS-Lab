const op2 = document.getElementById("op2");

let fnoutput = "";

function fndisplayOutput(...values) {
    fnoutput += values.join(" ") + "\n";
}

// Function declaration
function greet() {
    return "Hello JavaScript!";
}
fndisplayOutput(greet());

// Parameters and arguments
function add(a, b) {
    return a + b;
}
fndisplayOutput("Sum:", add(10, 200));

// Return statement
function multiply(a, b) {
    return a * b;
}
let product = multiply(5, 4);
fndisplayOutput("Product:", product);

// Function expression
const subtract = function(a, b) {
    return a - b;
};
fndisplayOutput("Difference:", subtract(20, 5));

// Arrow function
const square = (n) => n * n;
fndisplayOutput("Square:", square(5));

// Default parameters
function welcome(name = "Guest") {
    return "Welcome " + name;
}
fndisplayOutput(welcome("Kalpana"));
fndisplayOutput(welcome());

// Rest parameters
function total(...numbers) {
    let sum = 0;

    for (let n of numbers) {
        sum += n;
    }

    return sum;
}
fndisplayOutput("Total:", total(10, 20, 30, 40));

// Anonymous function
const message = function() {
    return "Learning Functions";
};
fndisplayOutput(message());

// Callback function
function showResult(callback) {
    return callback();
}

let callbackResult = showResult(function() {
    return "Callback executed!";
});
fndisplayOutput(callbackResult);

// Recursive function
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
fndisplayOutput("Factorial:", factorial(5));

// Display output
op2.textContent = fnoutput;