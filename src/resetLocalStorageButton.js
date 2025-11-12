function resetLocalStorageButton(button){
    const resetCookiesButton = document.querySelector(button);

    function resetLocalStorage(){
        localStorage.clear();
        location.reload();
    };

    resetCookiesButton.addEventListener("click", resetLocalStorage);
};