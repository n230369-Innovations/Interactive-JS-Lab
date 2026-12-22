const op3 = document.getElementById("op3");

let eventOutput = "";

function eventDisplayOutput(...values) {
    eventOutput += values.join(" ") + "\n";
    op3.textContent = eventOutput;
}

// Click event
const clickBtn = document.getElementById("clickBtn");

clickBtn.addEventListener("click", function() {
    eventDisplayOutput("Button clicked!");
});

// Double click event
const doubleBtn = document.getElementById("doubleBtn");

doubleBtn.addEventListener("dblclick", function() {
    eventDisplayOutput("Button double-clicked!");
});

// Mouse events
const mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("mouseover", function() {
    eventDisplayOutput("Mouse entered the box");
});

mouseBox.addEventListener("mouseout", function() {
    eventDisplayOutput("Mouse left the box");
});

// Keyboard events
const keyInput = document.getElementById("keyInput");

keyInput.addEventListener("keydown", function(event) {
    eventDisplayOutput("Key pressed:", event.key);
});

// Input event
const textInput = document.getElementById("textInput");
const liveText = document.getElementById("liveText");

textInput.addEventListener("input", function() {
    liveText.textContent = textInput.value;
    eventDisplayOutput("Input:", textInput.value);
});

// Change event
const colorSelect = document.getElementById("colorSelect");
const demo=document.getElementById("eventdemo");
colorSelect.addEventListener("change", function() {
    eventDisplayOutput("Selected color:", colorSelect.value);
    demo.style.backgroundColor=colorSelect.value;
});

// Focus and blur events
const focusInput = document.getElementById("focusInput");

focusInput.addEventListener("focus", function() {
    eventDisplayOutput("Input focused");
});

focusInput.addEventListener("blur", function() {
    eventDisplayOutput("Input lost focus");
});

// Form submit event
const myForm = document.getElementById("myForm");

myForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;

    eventDisplayOutput("Form submitted:", username);
});

// Event object
const eventBtn = document.getElementById("eventBtn");

eventBtn.addEventListener("click", function(event) {
    eventDisplayOutput("Event type:", event.type);
    eventDisplayOutput("Target:", event.target.id);
});

// Event propagation
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", function() {
    eventDisplayOutput("Parent clicked");
});

child.addEventListener("click", function() {
    eventDisplayOutput("Child clicked");
});