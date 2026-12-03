
export function initNote() {
    const openButton = document.querySelector("#open-note");
    const noteForm = document.querySelector("#note-form");
    const messageInput = document.querySelector("#note-message");
    const sendButton = document.querySelector("#send-note");

    // Pastikan seluruh elemen tersedia
    if (!openButton || !noteForm || !messageInput || !sendButton) {
        return;
    }

    // Membuka kotak pesan
    openButton.addEventListener("click", () => {
        noteForm.hidden = false;
        openButton.hidden = true;

        messageInput.focus();
    });

    // Mengirim pesan melalui WhatsApp
    sendButton.addEventListener("click", () => {
        const tekstambahan = "\n\nWith bhirtday moment";
        const message = (messageInput.value + tekstambahan).trim();

        if (!message) {
            alert("Please write a little message first ♡");
            messageInput.focus();
            return;
        }

        // Ganti dengan nomor WhatsApp tujuan
        //BTW ini nomernya ais
        const phoneNumber = "6282317423654";

        const whatsappURL =
            `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
}
