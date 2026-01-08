// project_register.js - Handles register page functionality

class RegisterPage {
    constructor() {
        this.form = document.getElementById('register-form');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', this.handleSubmit.bind(this));
        }
    }

    handleSubmit(event) {
        event.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        // Basic validation
        if (!name || !email || !password || !confirmPassword) {
            this.showMessage('Please fill in all fields.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            this.showMessage('Passwords do not match.', 'error');
            return;
        }

        // Simulate registration
        this.showMessage('Registering...', 'info');
        setTimeout(() => {
            // For demo, redirect to login page
            window.location.href = 'login.html';
        }, 1000);
    }

    showMessage(message, type) {
        let messageDiv = document.getElementById('register-message');
        if (!messageDiv) {
            messageDiv = document.createElement('div');
            messageDiv.id = 'register-message';
            this.form.appendChild(messageDiv);
        }
        messageDiv.textContent = message;
        messageDiv.className = 'message ' + type;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new RegisterPage();
});