// menubar___________
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
    menuBtn.textContent = navbar.classList.contains("active") ? "✕" : "☰";
});
// ____________ output display
const runButtons = document.querySelectorAll('.run-btn');
runButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const article = btn.closest('.example');
        const output = article.querySelector('.output');
        output.style.display =
            (output.style.display === 'block' ? 'none' : 'block');
        // if(output.style.display=='block'){
        //     btn.innerHTML= "<i class='fa-solid fa-stop'></i>";
        // }
        // else{
        //     btn.innerHTML= "<i class='fa-solid fa-play'></i>";
        // }
    });
});
// ____________ to top________
const totop = document.getElementById("totop");
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        totop.style.display = "block";
    } else {
        totop.style.display = "none";
    } 
});
totop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// ___________
