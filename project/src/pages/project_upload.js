// project_upload.js - Handles resume upload functionality

class ResumeUploader {
    constructor() {
        this.form = document.getElementById('upload-form');
        this.fileInput = document.getElementById('resume-file');
        this.statusDiv = document.getElementById('upload-status');
        this.init();
    }

    init() {
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
        this.fileInput.addEventListener('change', this.handleFileSelect.bind(this));
    }

    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            this.validateFile(file);
        }
    }

    validateFile(file) {
        const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        const maxSize = 5 * 1024 * 1024; // 5MB

        if (!allowedTypes.includes(file.type)) {
            this.showStatus('Please select a PDF or DOCX file.', 'error');
            return false;
        }

        if (file.size > maxSize) {
            this.showStatus('File size must be less than 5MB.', 'error');
            return false;
        }

        this.showStatus('File selected: ' + file.name, 'success');
        return true;
    }

    async handleSubmit(event) {
        event.preventDefault();
        const file = this.fileInput.files[0];

        if (!file || !this.validateFile(file)) {
            return;
        }

        this.showStatus('Uploading and analyzing...', 'info');

        try {
            const result = await API.uploadResume(file);
            // Redirect to result page with data
            window.location.href = 'result.html?data=' + encodeURIComponent(JSON.stringify(result));
        } catch (error) {
            this.showStatus('Upload failed: ' + error.message, 'error');
        }
    }

    showStatus(message, type) {
        this.statusDiv.textContent = message;
        this.statusDiv.className = 'upload-status ' + type;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new ResumeUploader();
});