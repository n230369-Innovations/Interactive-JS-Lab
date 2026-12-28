const s=document.getElementById("hero-msg");
var typewriter = new Typewriter(s, {
    loop: true
});
typewriter.typeString("JavaScript makes web alive.")
    .pauseFor(0)
    .start();
// __________________________________
VanillaTilt.init(document.querySelectorAll(".item"), {
max: 12,
    speed: 600,
    scale: 1.04,
    glare: true,
    "max-glare": 0.25,
    perspective: 1000,
    gyroscope: false
});