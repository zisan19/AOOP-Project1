// project_login.js - Handles login page functionality

class LoginPage {
    constructor() {
        this.form = document.getElementById('login-form');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', this.handleSubmit.bind(this));
        }
    }

    handleSubmit(event) {
        event.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Basic validation
        if (!email || !password) {
            this.showMessage('Please fill in all fields.', 'error');
            return;
        }

        // Simulate login
        this.showMessage('Logging in...', 'info');
        setTimeout(() => {
            // For demo, redirect to upload page
            window.location.href = 'upload.html';
        }, 1000);
    }

    showMessage(message, type) {
        let messageDiv = document.getElementById('login-message');
        if (!messageDiv) {
            messageDiv = document.createElement('div');
            messageDiv.id = 'login-message';
            this.form.appendChild(messageDiv);
        }
        messageDiv.textContent = message;
        messageDiv.className = 'message ' + type;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new LoginPage();
});