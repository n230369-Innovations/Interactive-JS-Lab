const op5 = document.getElementById("op5");
const triggerBtn = document.getElementById("triggerBtn");
let triggerOutput = "";
function triggerDisplayOutput(...values) {
    triggerOutput += values.join(" ") + "\n";
    op5.textContent = triggerOutput;
}

// Click event
triggerBtn.addEventListener("click", function() {
    triggerDisplayOutput("Button clicked!");
});

// Custom event
const customEvent = new Event("myEvent");

triggerBtn.addEventListener("myEvent", function() {
    triggerDisplayOutput("Custom event triggered!");
});

triggerBtn.dispatchEvent(customEvent);