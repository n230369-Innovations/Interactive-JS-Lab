const op1=document.getElementById("op1");
let studentName = "Kalpana";
let marks = 95;
// typeof
let age = 20;             
let isStudent = true; 
let result;              
let value = null;             
let person = {name:"Ravi"};   
let numbers = [10, 20, 30];  
// global scope
let college = "RGUKT";
function showCollege() {
    displayOutput(college);
}
// function scope
function display() {
var message = "Hello";
displayOutput(message);
}
// 
let output="";
function displayOutput(...values){
    output+=values.join("")+"\n";
};
displayOutput(studentName);
displayOutput(marks); 
displayOutput("\nChecking type:");
displayOutput(typeof age);
displayOutput(typeof isStudent); 
displayOutput(typeof result);   
displayOutput(typeof value);
displayOutput(typeof person); 
displayOutput(typeof numbers);
// gloval scope
displayOutput("\nglobal scope:");
displayOutput(showCollege());
//function scope
displayOutput("\nfunction scope:");
displayOutput(display());
// block scope
if (true) {
    let marks = 96;
    displayOutput(marks);
}
op1.textContent=output;
