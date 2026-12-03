
const galleryPhotos = [
    {
        src: "assets/image/memory-booth/memory-01.jpg",
        alt: "Memory photo 01"
    },
    {
        src: "assets/image/memory-booth/memory-02.jpg",
        alt: "Memory photo 02"
    },
    {
        src: "assets/image/memory-booth/memory-03.jpg",
        alt: "Memory photo 03"
    },
    {
        src: "assets/image/memory-booth/memory-04.jpg",
        alt: "Memory photo 04"
    },
    {
        src: "assets/image/memory-booth/memory-05.jpg",
        alt: "Memory photo 05"
    },
    {
        src: "assets/image/memory-booth/memory-06.jpg",
        alt: "Memory photo 06"
    },
    {
        src: "assets/image/memory-booth/memory-07.jpg",
        alt: "Memory photo 07"
    },
    {
        src: "assets/image/memory-booth/memory-08.jpg",
        alt: "Memory photo 08"
    }
];

function createPhotoFrame(photo) {
    const figure = document.createElement("figure");
    figure.classList.add("memory-photo");

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";

    figure.appendChild(image);

    return figure;
}

function renderGallery() {
    const panelOne = document.getElementById("gallery-panel-one");
    const panelTwo = document.getElementById("gallery-panel-two");

    // Membagi foto menjadi dua kelompok
    const firstPanelPhotos = galleryPhotos.slice(0, 4);
    const secondPanelPhotos = galleryPhotos.slice(4, 8);

    // Menampilkan empat foto pada panel pertama
    firstPanelPhotos.forEach((photo) => {
        const frame = createPhotoFrame(photo);
        panelOne.appendChild(frame);
    });

    // Menampilkan empat foto pada panel kedua
    secondPanelPhotos.forEach((photo) => {
        const frame = createPhotoFrame(photo);
        panelTwo.appendChild(frame);
    });
}


export function initGallery() {
    const panelOne = document.getElementById("gallery-panel-one");
    const panelTwo = document.getElementById("gallery-panel-two");

    // Pastikan kedua panel tersedia
    if (!panelOne || !panelTwo) {
        console.error("Memory Booth panels tidak ditemukan.");
        return;
    }

    // Jalankan proses pembuatan galeri
    renderGallery();
}

