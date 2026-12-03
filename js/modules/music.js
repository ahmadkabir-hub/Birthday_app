
export function initMusic() {
    const audio = document.getElementById("background-audio");
    
    audio.loop = true;

    const player = document.getElementById("music-player");
    const toggleButton = document.getElementById("music-toggle");
    const progress = document.getElementById("music-progress");

    const currentTimeLabel = document.getElementById("music-current-time");
    const durationLabel = document.getElementById("music-duration");

    if (
        !audio ||
        !player ||
        !toggleButton ||
        !progress ||
        !currentTimeLabel ||
        !durationLabel
    ) {
        console.error("Music Player elements tidak ditemukan.");
        return;
    }

    // Mengubah detik menjadi format menit:detik
    function formatTime(time) {
        if (!Number.isFinite(time)) return "0:00";

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);

        return `${minutes}:${String(seconds).padStart(2, "0")}`;
    }

    // Play dan Pause
    toggleButton.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
            } catch (error) {
                console.error("Musik gagal diputar:", error);
            }
        } else {
            audio.pause();
        }
    });

    // Memperbarui tampilan tombol
    function updatePlayButton() {
        if (audio.paused) {
            toggleButton.textContent = "▶";
            toggleButton.setAttribute("aria-label", "Play music");
        } else {
            toggleButton.textContent = "||";
            toggleButton.setAttribute("aria-label", "Pause music");
        }
    }

    audio.addEventListener("play", updatePlayButton);
    audio.addEventListener("pause", updatePlayButton);

    // Mengambil durasi lagu
    audio.addEventListener("loadedmetadata", () => {
        durationLabel.textContent = formatTime(audio.duration);
        progress.max = audio.duration;
    });

    // Memperbarui progress bar
    audio.addEventListener("timeupdate", () => {
        currentTimeLabel.textContent = formatTime(audio.currentTime);
        progress.value = audio.currentTime;
    });

    // Memungkinkan pengunjung memilih posisi lagu
    progress.addEventListener("input", () => {
        audio.currentTime = Number(progress.value);
    });

    // Menangani perubahan ketika lagu selesai
    audio.addEventListener("ended", updatePlayButton);

    return function revealMusicPlayer() {
        player.hidden = false;
    };
}
