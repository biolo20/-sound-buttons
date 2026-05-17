const pads = document.querySelectorAll(".pad");

// opzionale: cache audio (zero lag)
const sounds = {};

pads.forEach(pad => {
    const file = pad.dataset.sound;
    sounds[file] = new Audio("sounds/" + file);
});

pads.forEach(pad => {
    pad.addEventListener("click", () => {
        const file = pad.dataset.sound;
        const audio = sounds[file];

        audio.currentTime = 0;
        audio.play();

        pad.classList.add("active");

        setTimeout(() => {
            pad.classList.remove("active");
        }, 150);
    });
});