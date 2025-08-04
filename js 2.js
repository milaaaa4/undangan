document.addEventListener('DOMContentLoaded', function() {
    
    const cover = document.getElementById('cover');
    const openButton = document.getElementById('open-invitation');
    const mainContent = document.getElementById('main-content');
    const music = document.getElementById('background-music');

    // --- FUNGSI UNTUK MEMBUKA UNDANGAN ---
    openButton.addEventListener('click', () => {
        cover.classList.add('hidden');
        mainContent.style.display = 'block';
        document.body.style.overflow = 'auto'; // Mengizinkan scroll

        // Memulai musik setelah undangan dibuka
        music.play().catch(e => console.log("Autoplay dicegah:", e));
    });

    // --- FUNGSI UNTUK NAMA TAMU DARI URL ---
    // Cara penggunaan: index.html?to=Nama+Tamu
    const urlParams = new URLSearchParams(window.location.search);
    const guest = urlParams.get('to');
    if (guest) {
        document.getElementById('guest-name').textContent = guest.replace(/\+/g, ' ');
    } else {
        document.getElementById('guest-name').textContent = "Sahabat/Kerabat";
    }

    // --- FUNGSI HITUNG MUNDUR ---
    const countdownDate = new Date("2025-09-22T08:00:00").getTime();
    const countdownFunction = setInterval(function() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
            clearInterval(countdownFunction);
            document.getElementById("countdown").innerHTML = "<div class='text-center w-full font-display text-2xl text-amber-300'>Acara Telah Dimulai</div>";
            return;
        }

        document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
        document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
        document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
        document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');
    }, 1000);

    // --- FUNGSI NAVIGASI AKTIF SAAT SCROLL ---
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href').substring(1) === entry.target.id);
                });
            }
        });
    }, { rootMargin: "-50% 0px -50% 0px" }); // Aktif di tengah layar

    sections.forEach(section => observer.observe(section));

    // --- FUNGSI SALIN REKENING ---
    const copyButton = document.getElementById('copy-button');
    copyButton.addEventListener('click', () => {
        const accountNumber = document.getElementById('account-number').innerText;
        const copyFeedback = document.getElementById('copy-feedback');
        navigator.clipboard.writeText(accountNumber).then(() => {
            copyFeedback.innerText = 'Nomor rekening berhasil disalin!';
            setTimeout(() => { copyFeedback.innerText = ''; }, 3000);
        }).catch(err => {
            console.error('Gagal menyalin:', err);
            copyFeedback.innerText = 'Gagal menyalin.';
        });
    });

    // --- FUNGSI BUKU TAMU & RSVP ---
    const guestbookForm = document.getElementById('guestbook-form');
    guestbookForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('form-guest-name').value;
        const message = document.getElementById('guest-message').value;
        const attendance = document.querySelector('input[name="attendance"]:checked').value;

        const attendanceStatus = attendance === 'Hadir' 
            ? `<p class="text-xs font-semibold text-green-400 mt-2">✓ Hadir</p>`
            : `<p class="text-xs font-semibold text-red-400 mt-2">✗ Tidak Hadir</p>`;

        const newWish = document.createElement('div');
        newWish.className = 'wish-card';
        newWish.innerHTML = `
            <p class="font-bold text-amber-200">${escapeHTML(name)}</p>
            <p class="text-amber-200/80 my-1">${escapeHTML(message)}</p>
            ${attendanceStatus}
        `;
        
        document.getElementById('guestbook-display').prepend(newWish);
        this.reset();
    });

    function escapeHTML(str) {
        return str.replace(/[&<>"']/g, match => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[match]));
    }

    // --- FUNGSI PEMUTAR MUSIK ---
    const musicToggle = document.getElementById('music-toggle');
    let isPlaying = false;
    music.onplaying = () => { isPlaying = true; musicToggle.classList.add('playing'); };
    music.onpause = () => { isPlaying = false; musicToggle.classList.remove('playing'); };
    musicToggle.addEventListener('click', () => { isPlaying ? music.pause() : music.play(); });
});
