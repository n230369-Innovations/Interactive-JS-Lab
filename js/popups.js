const op6 = document.getElementById("op6");

let popupOutput = "";

function popupDisplayOutput(...values) {
    popupOutput += values.join(" ") + "\n";
    op6.textContent = popupOutput;
}

// Alert box
document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to JavaScript!");
    popupDisplayOutput("Alert displayed!");
});

// Confirm box
document.getElementById("confirmBtn").addEventListener("click", function() {
    let answer = confirm("Do you want to continue?");
    popupDisplayOutput("Confirmation:", answer);
});

// Prompt box
document.getElementById("promptBtn").addEventListener("click", function() {
    let username = prompt("Enter your name:");

    if (username === null) {
        popupDisplayOutput("Prompt cancelled.");
    } else {
        popupDisplayOutput("Name:", username);
    }
});