import { initMusic } from "./modules/music.js";
import { initLanding } from "./modules/landing.js";
import { initEnvelope } from "./modules/envelope.js";
import { initGallery } from "./modules/gallery.js";
import { initNote } from "./modules/note.js";

document.addEventListener("DOMContentLoaded", () => {
    const revealMusicPlayer = initMusic();

    const revealEnvelope = initEnvelope(revealMusicPlayer);

    initLanding(revealEnvelope);

    initGallery();

    initNote();
});