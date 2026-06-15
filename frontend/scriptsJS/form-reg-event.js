document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('registerModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modalEventTitle');
    const eventInput = document.getElementById('eventInput');
    const regForm = document.getElementById('registrationForm');
    const actionButtons = document.querySelectorAll('.event-card button');

    actionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const eventCard = e.target.closest('.event-card');
            const eventTitle = eventCard.querySelector('.event-title').textContent;

            modalTitle.textContent = `Регистрация: ${eventTitle}`;
            eventInput.value = eventTitle;
            modal.style.display = 'flex';
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    regForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            event: eventInput.value,
            name: document.getElementById('userName').value,
            email: document.getElementById('userEmail').value,
            phone: document.getElementById('userPhone').value
        };

        alert(`Успешно! Вы зарегистрированы на: "${formData.event}". Подтверждение отправлено на ${formData.email}`);
        
        regForm.reset();
        modal.style.display = 'none';
    });
});
