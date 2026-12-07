document.addEventListener('DOMContentLoaded', () => {
    // 1. Xonalarni toifa bo'yicha filtrlash
    const filterBtns = document.querySelectorAll('.filter-btn');
    const roomCards = document.querySelectorAll('.room-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            roomCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 2. Xona kartochkasidan "Tanlash" tugmasi bosilganda formaga o'tkazish
    const selectRoomBtns = document.querySelectorAll('.select-room-btn');
    const roomTypeSelect = document.getElementById('roomType');

    selectRoomBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const price = btn.getAttribute('data-price');
            roomTypeSelect.value = price;
            calculateTotal();
            document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 3. Sanalarni avtomatik o'rnatish va umumiy narxni hisoblash
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    const nightsCountEl = document.getElementById('nightsCount');
    const totalPriceEl = document.getElementById('totalPrice');

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    checkInInput.value = today.toISOString().split('T')[0];
    checkOutInput.value = tomorrow.toISOString().split('T')[0];

    function calculateTotal() {
        const start = new Date(checkInInput.value);
        const end = new Date(checkOutInput.value);
        const pricePerNight = parseInt(roomTypeSelect.value, 10);

        let diffTime = end - start;
        let nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (isNaN(nights) || nights < 1) {
            nights = 1;
        }

        const total = nights * pricePerNight;
        nightsCountEl.textContent = nights;
        totalPriceEl.textContent = total.toLocaleString('uz-UZ') + " so'm";
    }

    checkInInput.addEventListener('change', calculateTotal);
    checkOutInput.addEventListener('change', calculateTotal);
    roomTypeSelect.addEventListener('change', calculateTotal);
    calculateTotal();

    // 4. Bron qilish formasini yuborish
    const bookingForm = document.getElementById('bookingForm');
    const bookingResult = document.getElementById('bookingResult');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value;
        const phone = document.getElementById('phone').value;
        const guests = document.getElementById('guests').value;
        const checkIn = checkInInput.value;
        const checkOut = checkOutInput.value;
        const roomText = roomTypeSelect.options[roomTypeSelect.selectedIndex].text;
        const total = totalPriceEl.textContent;
        const bookingCode = 'GR-' + Math.floor(1000 + Math.random() * 9000);

        bookingResult.innerHTML = `
            <h4>✅ Bron muvaffaqiyatli qabul qilindi!</h4>
            <p><strong>Bron raqami:</strong> #${bookingCode}</p>
            <p><strong>Mehmon:</strong> ${fullName} (${phone})</p>
            <p><strong>Xona:</strong> ${roomText} (${guests} kishi)</p>
            <p><strong>Sana:</strong> ${checkIn} dan ${checkOut} gacha</p>
            <p><strong>Umumiy summa:</strong> ${total}</p>
        `;
        bookingResult.classList.remove('hidden');
        bookingForm.reset();
        checkInInput.value = today.toISOString().split('T')[0];
        checkOutInput.value = tomorrow.toISOString().split('T')[0];
        calculateTotal();
    });
});