// FIND ELEMENTS

const openButton =
    document.querySelector("#openButton");

const opening =
    document.querySelector("#opening");

const letterPage =
    document.querySelector("#letterPage");

const detailsButton =
    document.querySelector("#detailsButton");


// OPEN INVITATION

openButton.addEventListener("click", function() {

    opening.style.display = "none";

    letterPage.classList.add("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// CREATE SPARKLING STARS

const starsContainer =
    document.querySelector("#stars");

for (let i = 0; i < 45; i++) {

    const star =
        document.createElement("span");

    star.className = "star";

    star.textContent = "✦";

    star.style.left =
        Math.random() * 100 + "%";

    star.style.top =
        Math.random() * 100 + "%";

    star.style.fontSize =
        (Math.random() * 12 + 5) + "px";

    star.style.animationDelay =
        Math.random() * 4 + "s";

    star.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    starsContainer.appendChild(star);

}


// CONTINUE BUTTON

detailsButton.addEventListener("click", function() {

    document.querySelector(".event-section")
        .scrollIntoView({
            behavior: "smooth"
        });

});
