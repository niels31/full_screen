const overlay=document.createElement("div");
overlay.id="overlay";
const body=document.body;

function fullScreen(event) {
    const media=event.currentTarget.cloneNode(true);
    overlay.appendChild(media);
    body.appendChild(overlay);
    body.style.overflow="hidden";
}

function exitFullScreen(event) {
    if (event.target !== event.currentTarget) {
        return;
    };
    body.removeChild(overlay);
    overlay.replaceChildren();
    body.style.overflow="revert";
}

overlay.addEventListener("click", exitFullScreen);

const medias=document.querySelectorAll("img, video");
medias.forEach(media => {
    media.addEventListener("click", fullScreen);
});