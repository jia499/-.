// Find the envelope
const envelope = document.querySelector(".envelope");

// Find the button
const openButton = document.querySelector("#openButton");

// When the button is clicked
openButton.addEventListener("click", function() {

    // Open the envelope
    envelope.classList.add("open");

    // Change button text
    openButton.textContent = "INVITATION OPENED";

});
