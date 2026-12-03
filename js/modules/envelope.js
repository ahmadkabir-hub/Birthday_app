import { initLetter } from "./letter.js";

export function initEnvelope(revealMusicPlayer = () => {}) {
    const scene = document.querySelector("#envelope");
    const flap = document.querySelector("#envelope-flap");
    const seal = document.querySelector("#envelope-seal");
    const letter = document.querySelector("#letter");
    const letterContent = document.querySelector("#letter-content");

    if (!scene || !flap || !seal || !letter || !letterContent) {
        return () => {};
    }

    let isOpened = false;

    function revealEnvelope() {
        const landing = document.querySelector("#landing");

        if (!landing || !window.gsap) return;

        landing.hidden = false;

        gsap.to(landing, {
            opacity: 0,
            y: -20,
            duration: 0.6,
            ease: "power2.in",
            onComplete: () => {
                landing.hidden = true;
                scene.hidden = false;

                gsap.fromTo(
                    scene,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: "power3.out"
                    }
                );
            }
        });
    }

  
function openLetter() {
    if (isOpened) return;

    isOpened = true;

    const envelope = document.querySelector("#envelope-object");
    const wrapper = document.querySelector(".envelope-wrapper");

    if (!window.gsap || !envelope || !wrapper) return;

    envelope.classList.add("is-open");

    // Simpan ukuran awal sebelum perubahan
    const initialWidth = letter.offsetWidth;
    const initialHeight = letter.offsetHeight;
    const initialLeft = letter.offsetLeft;
    const initialTop = letter.offsetTop;

    const isMobile = window.matchMedia("(max-width: 600px)").matches;

    const targetWidth = Math.min(
        isMobile ? window.innerWidth * 0.9 : 560,
        window.innerWidth - 32
    );

    const targetHeight = Math.min(
        isMobile ? 460 : 420,
        window.innerHeight * (isMobile ? 0.58 : 0.62)
    );

    const timeline = gsap.timeline({
    defaults: {
        ease: "power2.out"
    },

    onComplete: () => {
        initLetter();

        revealMusicPlayer();

         const memoryBooth = document.querySelector("#memory-booth");
         const noteSection = document.querySelector("#note-section");

    if (memoryBooth) {
        memoryBooth.hidden = false;
    }

     if (noteSection) {
        noteSection.hidden = false;
    }
    }
    });

    timeline
        .to(seal, {
            scale: 0,
            opacity: 0,
            duration: 0.3
        })
        .to(flap, {
            rotateX: -180,
            duration: 0.8,
            ease: "power2.inOut"
        }, "<")
        .to(letter, {
            y: -145,
            duration: 1,
            ease: "power3.out"
        }, "-=0.2")
        .to(letterContent, {
            opacity: 1,
            y: 0,
            duration: 0.6
        }, "-=0.3")

        // Mulai transisi menjadi buku
        .add(() => {
            document.querySelector("#envelope").classList.add("is-reading");
            envelope.classList.add("is-reading");
        })

        .to(wrapper, {
            height: targetHeight,
            duration: 1,
            ease: "power3.inOut"
        }, "+=0.2")

        .fromTo(letter, {
            width: initialWidth,
            height: initialHeight,
            left: initialLeft,
            top: initialTop,
            bottom: "auto",
            xPercent: 0,
            y: -145
        }, {
            width: targetWidth,
            height: targetHeight,
            left: "50%",
            top: 0,
            bottom: "auto",
            xPercent: -50,
            y: 0,
            duration: 1,
            ease: "power3.inOut"
        }, "<");
}



    seal.addEventListener("click", openLetter);

    return revealEnvelope;
}

