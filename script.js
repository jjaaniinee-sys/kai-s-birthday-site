
const openButton = document.getElementById("openButton");
const envelope = document.getElementById("envelope");

// switch between pages
function showPage(pageId) {

    const pages = document.querySelectorAll(".screen");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById(pageId);

    if (nextPage) {
        nextPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// page 1: open envelope
openButton.addEventListener("click", function() {

    envelope.classList.add("open");

    openButton.textContent = "opening...";
    openButton.disabled = true;

    setTimeout(function() {
        showPage("trollPage");
    }, 900);

});

// next buttons
const nextButtons = document.querySelectorAll(".next-button");

nextButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const nextPageId = button.getAttribute("data-next");

        showPage(nextPageId);

    });

});

// secret heart button
const secretHeart = document.getElementById("secretHeart");
const secretMessage = document.getElementById("secretMessage");

secretHeart.addEventListener("click", function() {

    secretMessage.classList.toggle("show");

});
