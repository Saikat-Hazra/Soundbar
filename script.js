const buttons = document.querySelectorAll(".sound-btn");
const volumeSlider = document.getElementById("volume");
const muteBtn = document.getElementById("mute-btn");

let isMuted = false;

// Play sound on button click
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const soundName = btn.getAttribute("data-sound");
        const audio = new Audio(`sounds/${soundName}.mp3`);
        audio.volume = isMuted ? 0 : volumeSlider.value;
        audio.play();
    });
});

// Volume slider
volumeSlider.addEventListener("input", () => {
    if (volumeSlider.value == 0) {
        isMuted = true;
        muteBtn.textContent = "Unmute";
    } else {
        isMuted = false;
        muteBtn.textContent = "Mute";
    }
});

// Mute button
muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;

    muteBtn.textContent = isMuted ? "Unmute" : "Mute";
});


// JS: add and remove .playing class on click
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const soundName = btn.getAttribute("data-sound");
    const audio = new Audio(`sounds/${soundName}.mp3`);
    audio.volume = isMuted ? 0 : volumeSlider.value;
    audio.play();

    btn.classList.remove("playing");
    // force reflow to restart animation
    void btn.offsetWidth;
    btn.classList.add("playing");
  });
});