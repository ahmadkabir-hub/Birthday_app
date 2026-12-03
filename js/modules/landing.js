export function initLanding(onOpen) {
    const openButton = document.querySelector("#open-surprise");

    if (!openButton) return;

    openButton.addEventListener("click", () => {
        onOpen();
    });
}