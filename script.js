const revealBtn = document.getElementById("revealBtn");

const firstScreen = document.getElementById("firstScreen");
const message = document.getElementById("message");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const secondQuestion = document.getElementById("secondQuestion");

const unfortunatelyBtn =
    document.getElementById("unfortunatelyBtn");

const goBackBtn =
    document.getElementById("goBackBtn");

const response =
    document.getElementById("response");

const noResponse =
    document.getElementById("noResponse");

const heartsContainer =
    document.getElementById("hearts");


/* -----------------------------
   FIRST SCREEN → PROPOSAL
----------------------------- */

revealBtn.addEventListener("click", () => {

    firstScreen.style.display = "none";

    message.classList.add("show");

    createHeartBurst(8);
});


/* -----------------------------
   YES ❤️
----------------------------- */

yesBtn.addEventListener("click", () => {

    message.style.display = "none";

    response.classList.add("show");

    createHeartBurst(35);

});


/* -----------------------------
   MAYBE NOT
----------------------------- */

noBtn.addEventListener("click", () => {

    message.style.display = "none";

    secondQuestion.classList.add("show");

    createHeartBurst(5);

});


/* -----------------------------
   GO BACK
----------------------------- */

goBackBtn.addEventListener("click", () => {

    secondQuestion.classList.remove("show");

    message.classList.add("show");

});


/* -----------------------------
   UNFORTUNATELY, NO
----------------------------- */

unfortunatelyBtn.addEventListener("click", () => {

    secondQuestion.style.display = "none";

    noResponse.classList.add("show");

});


/* -----------------------------
   FLOATING HEARTS
----------------------------- */

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    const symbols = [
        "♡",
        "♥",
        "💗",
        "💖",
        "✨"
    ];

    heart.innerText =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (12 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}


/* Continuous hearts */

setInterval(createHeart, 900);


/* Heart burst */

function createHeartBurst(amount) {

    for (let i = 0; i < amount; i++) {

        setTimeout(() => {

            createHeart();

        }, i * 80);

    }

}