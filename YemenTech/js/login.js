// Function to show register form and hide login form
function showRegisterForm() {
    document.querySelector('.login-container').style.display = 'none';
    document.getElementById('registerContainer').style.display = 'flex';
}

// Function to show login form and hide register form
function showLoginForm() {
    document.getElementById('registerContainer').style.display = 'none';
    document.querySelector('.login-container').style.display = 'flex';
}

// Add event listeners when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // Show register form button
    document.getElementById('showRegisterBtn').addEventListener('click', showRegisterForm);

    // Show login form button
    document.getElementById('showLoginBtn').addEventListener('click', showLoginForm);

    // Back to login link
    document.getElementById('backToLoginLink').addEventListener('click', showLoginForm);

    // Form validation for login form
    document.getElementById('loginForm').addEventListener('submit', function (e) {
        e.preventDefault();

        let isValid = true;
        const username = document.getElementById('username');
        const password = document.getElementById('password');

        // Validate username
        if (username.value.trim() === '') {
            username.classList.add('is-invalid');
            isValid = false;
        } else {
            username.classList.remove('is-invalid');
        }

        // Validate password
        if (password.value.length < 6) {
            password.classList.add('is-invalid');
            isValid = false;
        } else {
            password.classList.remove('is-invalid');
        }

        if (isValid) {
            // Simulate successful login
            alert('تم تسجيل الدخول بنجاح! سيتم توجيهك إلى الصفحة الرئيسية.');
            // In a real application, you would redirect to the main page
            window.location.href = 'index.html';
        }
    });

    // Form validation for register form
    document.getElementById('registerForm').addEventListener('submit', function (e) {
        e.preventDefault();

        let isValid = true;
        const fullname = document.getElementById('fullname');
        const email = document.getElementById('email');
        const newUsername = document.getElementById('newUsername');
        const newPassword = document.getElementById('newPassword');
        const confirmPassword = document.getElementById('confirmPassword');
        const agreeTerms = document.getElementById('agreeTerms');

        // Validate fullname
        if (fullname.value.trim() === '') {
            fullname.classList.add('is-invalid');
            isValid = false;
        } else {
            fullname.classList.remove('is-invalid');
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            email.classList.add('is-invalid');
            isValid = false;
        } else {
            email.classList.remove('is-invalid');
        }

        // Validate username
        if (newUsername.value.length < 3 || newUsername.value.length > 20) {
            newUsername.classList.add('is-invalid');
            isValid = false;
        } else {
            newUsername.classList.remove('is-invalid');
        }

        // Validate password
        if (newPassword.value.length < 8) {
            newPassword.classList.add('is-invalid');
            isValid = false;
        } else {
            newPassword.classList.remove('is-invalid');
        }

        // Validate confirm password
        if (confirmPassword.value !== newPassword.value) {
            confirmPassword.classList.add('is-invalid');
            isValid = false;
        } else {
            confirmPassword.classList.remove('is-invalid');
        }

        // Validate terms agreement
        if (!agreeTerms.checked) {
            agreeTerms.classList.add('is-invalid');