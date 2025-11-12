/**
 * 
 * @param {string} cookiePopupLocation 
 * @param {string} cookiePopupButton 
 */
function initializeCookiePopup(cookiePopupLocation, cookiePopupButton) {

    const cookiePopup = document.querySelector(cookiePopupLocation);
    const acceptCookiesButton = document.querySelector(cookiePopupButton);

    if(localStorage.getItem("cookieAccept") === "true"){
        cookiePopup.classList.add("hidden");
    }

function cookiesAccepted(){
        cookiePopup.classList.add("hidden");
        localStorage.setItem("cookieAccept","true");
}

    acceptCookiesButton.addEventListener("click", cookiesAccepted);
};