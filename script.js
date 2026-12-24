
// Open the Christmas present

function openLetter() {
    document.getElementById("intro").classList.add("hidden");

    const letter = document.getElementById("letter");
    letter.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Falling Christmas snow

function createSnow() {
    const snow = document.createElement("div");

    snow.className = "snowflake";
    snow.innerHTML = Math.random() > 0.5 ? "❄" : "❅";

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = (Math.random() * 12 + 10) + "px";
    snow.style.animationDuration = (Math.random() * 5 + 5) + "s";

    document.body.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 10000);
}

setInterval(createSnow, 250);
