// Contoh sederhana: Animasi fade-in saat scroll
window.addEventListener('scroll', function () {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        let position = card.getBoundingClientRect().top;
        let screenPosition = window.innerHeight / 1.3;

        if (position < screenPosition) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

// Anda bisa menambahkan fitur musik otomatis di sini