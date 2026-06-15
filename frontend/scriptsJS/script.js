document.addEventListener('DOMContentLoaded', () => {
const regForm = document.getElementById('registration');
const authForm = document.getElementById('author-f');
const showPassCheckbox = document.getElementById('showPass');
const passwordField = document.getElementById('password');

function isPasswordValid(passwordInput) {
    if (passwordInput && passwordInput.value.length < 6) {
        alert('Пароль должен содержать не менее 6 символов!');
        passwordInput.focus();
        return false; 
    }
    return true;
}
if (authForm) {
    authForm.addEventListener('submit', function(event) {
        event.preventDefault(); 
        if (isPasswordValid(passwordField)) {
            window.location.href = '/frontend/index.html'; 
        }
    });
}
if (regForm) {
    regForm.addEventListener('submit', function(event) {
        if (!isPasswordValid(passwordField)) {
            event.preventDefault();
        }
    });
}
if (showPassCheckbox && passwordField) {
    showPassCheckbox.addEventListener('change', function() {
        this.checked ? passwordField.type = 'text' : passwordField.type = 'password';
    });
}
})
