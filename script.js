const envelope =
    document.querySelector(".envelope");

const openButton =
    document.querySelector("#openButton");

const invitation =
    document.querySelector("#invitation");

openButton.addEventListener("click", function() {

    envelope.classList.add("open");

    openButton.textContent =
        "INVITATION OPENED";

    openButton.disabled = true;

    setTimeout(function() {

        invitation.classList.add("show");

        invitation.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 900);

});
