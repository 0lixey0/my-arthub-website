document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal');
    const openBtn = document.getElementById('modalbtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const fileInput = document.getElementById('post-image');
    const fileLabel = document.getElementById('file-label');

    if (fileInput && fileLabel) {
        fileInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                fileLabel.textContent = `✔️ ${this.files[0].name}`;
                fileLabel.style.backgroundColor = '#e0e5e0';
            }
        });
    }

    if (openBtn && modal) {
        openBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
    }

    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (modal && e.target === modal) {
            modal.style.display = 'none';
        }
    });

    
    const postForm = document.getElementById('postForm');
    const titleInput = document.getElementById('titleInput');
    const contentInput = document.getElementById('contentInput');

    if (postForm && titleInput && contentInput) {
        postForm.addEventListener('submit', function(event) {
            titleInput.style.borderColor = '';
            contentInput.style.borderColor = '';


            let isValid = true;
            let errorMessage = '';

            if (titleInput.value.trim().length > 50) {
                isValid = false;
                titleInput.style.borderColor = '#c0392b';
                errorMessage += `Заголовок не должен превышать 50 символов (сейчас: ${titleInput.value.length}).\n`;
            }

            if (contentInput.value.trim().length > 500) {
                isValid = false;
                contentInput.style.borderColor = '#c0392b';
                errorMessage += `Текст поста не должен превышать 500 символов (сейчас: ${contentInput.value.length}).\n`;
            }

            if (!isValid) {
                event.preventDefault();
                alert(errorMessage);
            }
        });
    }
});