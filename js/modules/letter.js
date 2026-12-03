

// ========================================
// ISI SURAT
// ========================================

const letterContent = `
Selamat ulang tahun!

Hari ini adalah hari yang istimewa.
Ada banyak hal yang ingin aku sampaikan
kepadamu melalui surat kecil ini.

Semoga hari-harimu selalu dipenuhi
kebahagiaan, kesehatan, dan hal-hal baik.

Terima kasih sudah menjadi bagian
dari cerita yang begitu berarti.

semoga semua keluh kesah yang selalu kamu
ceritakan kepadaku, menjadi penyemangat
yang bukan hanya menjadi bukti perjuangan
namun juga menjadi kenangan yang tidak bisa
kamu lupakan.

sejak kehadiranmu disini, rasanya sangat berbeda
aku lebih mengerti bagaimana perasaan tumbuh
dan bagaimana caraku memberi kenyamanan
ketika kamu butuh.

jika kamu sudah selesai membaca, bisa scroll sedikit kebawah...
`;


function createPage(pageNumber, content) {
    const page = document.createElement("article");

    page.className = "letter-page";

    page.innerHTML = `
        <span class="letter-page__number">
            ${String(pageNumber).padStart(2, "0")}
        </span>

        <span class="letter-page__eyebrow">
            ${pageNumber === 1 ? "THE BEGINNING" : "A LITTLE STORY"}
        </span>

        <h3>
            ${pageNumber === 1 ? "Happy Birthday!" : "With Love"}
        </h3>

        <p></p>

        <span class="letter-page__decoration">♡</span>
    `;

    page.querySelector("p").textContent = content;

    return page;
}


function canFitContent(content, pageNumber, pagesContainer) {
    // Buat halaman sementara untuk pengukuran
    const testPage = createPage(pageNumber, content);

    // Sembunyikan halaman, tetapi tetap pertahankan ukurannya
    testPage.style.visibility = "hidden";
    testPage.style.pointerEvents = "none";

    // Masukkan halaman sementara ke dalam wadah surat
    pagesContainer.appendChild(testPage);

    // Periksa apakah seluruh isi halaman masih muat
    const fits = testPage.scrollHeight <= testPage.clientHeight;

    // Hapus halaman sementara setelah pengukuran
    testPage.remove();

    return fits;
}


function paginateContent(content, pagesContainer) {
    const words = content.trim().split(/(\s+)/);

    const pages = [];

    let currentContent = "";
    let pageNumber = 1;

    words.forEach((token) => {
        const candidate = currentContent + token;

        // Periksa apakah teks masih muat
        if (
            canFitContent(candidate, pageNumber, pagesContainer) ||
            currentContent.trim() === ""
        ) {
            currentContent = candidate;
        } else {
            // Simpan isi halaman sebelumnya
            pages.push(currentContent.trim());

            // Mulai halaman baru
            pageNumber++;
            currentContent = token.trimStart();
        }
    });

    // Simpan sisa teks pada halaman terakhir
    if (currentContent.trim() !== "") {
        pages.push(currentContent.trim());
    }

    return pages;
}


export function initLetter() {
    const pagesContainer = document.querySelector("#letter-pages");
    const nextButton = document.querySelector("#next-page");
    const prevButton = document.querySelector("#prev-page");
    const indicator = document.querySelector("#page-indicator");

    if (!pagesContainer || !nextButton || !prevButton || !indicator) {
        return;
    }

    if (!window.gsap) {
        console.error("GSAP belum berhasil dimuat.");
        return;
    }

    // Bersihkan halaman lama jika fungsi dipanggil kembali
    pagesContainer.innerHTML = "";

    // Bagi isi surat secara otomatis
    const pageContents = paginateContent(letterContent, pagesContainer);

    // Buat elemen halaman berdasarkan hasil pembagian
    pageContents.forEach((content, index) => {
        const page = createPage(index + 1, content);
        pagesContainer.appendChild(page);
    });

    // Ambil halaman yang sudah berhasil dibuat
    const pages = pagesContainer.querySelectorAll(".letter-page");

    if (!pages.length) return;

    const totalPages = pages.length;


    let currentPage = 0;
    let isAnimating = false;

    // Persiapan tumpukan halaman
    pages.forEach((page, index) => {
        page.style.zIndex = totalPages - index;
        page.style.pointerEvents = index === 0 ? "auto" : "none";

        gsap.set(page, {
            rotationY: 0,
            transformOrigin: "left center"
        });
    });

    function updateNavigation() {
        indicator.textContent =
            `${String(currentPage + 1).padStart(2, "0")} / ${String(totalPages).padStart(2, "0")}`;

        prevButton.disabled = currentPage === 0;
        nextButton.disabled = currentPage === totalPages - 1;
    }

    function turnPage(direction) {
        if (isAnimating) return;

        const isNext = direction === "next";

        if (isNext && currentPage >= totalPages - 1) return;
        if (!isNext && currentPage <= 0) return;

        isAnimating = true;

        const pageIndex = isNext
            ? currentPage
            : currentPage - 1;

        const page = pages[pageIndex];

        // Letakkan halaman di lapisan terdepan selama animasi
        page.style.zIndex = totalPages + 1;
        page.style.pointerEvents = "none";

        gsap.to(page, {
            rotationY: isNext ? -180 : 0,
            duration: 1,
            ease: "power2.inOut",

            onComplete: () => {
                if (isNext) {
                    currentPage++;
                    // Halaman yang sudah dibalik masuk ke belakang
                    page.style.zIndex = 0;
                } else {
                    currentPage--;
                    // Halaman yang kembali menjadi halaman terdepan
                    page.style.zIndex = totalPages - pageIndex;
                }

                pages.forEach((item, index) => {
                    item.style.pointerEvents =
                        index === currentPage ? "auto" : "none";
                });

                updateNavigation();
                isAnimating = false;
            }
        });
    }

    nextButton.addEventListener("click", () => {
        turnPage("next");
    });

    prevButton.addEventListener("click", () => {
        turnPage("prev");
    });

    updateNavigation();
}
