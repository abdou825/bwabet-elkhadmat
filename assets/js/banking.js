// ===== البحث الذكي =====
const searchInput = document.getElementById('service-search');
const cards = document.querySelectorAll('.service-card');

searchInput.addEventListener('input', function () {
    const searchValue = this.value.toLowerCase().trim();

    // تقسيم البحث لكلمات (زي جوجل)
    const keywords = searchValue.split(" ");

    cards.forEach(card => {
        const text = card.innerText.toLowerCase();

        // لازم كل الكلمات تكون موجودة
        const match = keywords.every(word => text.includes(word));

        if (match) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
});