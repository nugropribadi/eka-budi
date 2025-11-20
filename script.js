document.addEventListener('DOMContentLoaded', function() {
    const coverPage = document.getElementById('cover-page');
    const mainPage = document.getElementById('main-page');
    const openButton = document.getElementById('open-invitation');
    const guestNameElement = document.getElementById('guest-name');
    
    // Fungsi untuk mendapatkan parameter dari URL (misal: ?to=NamaTamu)
    function getUrlParameter(name) {
        name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
        const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
        const results = regex.exec(location.search);
        return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
    }

    // 1. Ambil nama tamu dari URL (misal: undangan.html?to=Ani)
    const guestName = getUrlParameter('to');
    
    // Tampilkan nama tamu, jika ada. Default: "Keluarga/Kerabat"
    if (guestName) {
        guestNameElement.textContent = guestName;
    } else {
        guestNameElement.textContent = "Keluarga/Kerabat";
    }

    // 2. Handle tombol Buka Undangan
    openButton.addEventListener('click', function() {
        // Hilangkan halaman cover dengan transisi
        coverPage.style.opacity = '0';
        
        setTimeout(() => {
            coverPage.classList.add('hidden');
            
            // Tampilkan halaman utama
            mainPage.classList.remove('hidden');
            // Beri sedikit jeda sebelum opacity diubah agar transisi terlihat
            setTimeout(() => {
                mainPage.style.opacity = '1';
                // Opsional: Aktifkan musik/audio di sini jika ada.
            }, 50);
        }, 500); // Sesuaikan dengan durasi transisi CSS
    });
});
