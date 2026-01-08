// project_about.js - Handles about page functionality

class AboutPage {
    constructor() {
        this.init();
    }

    init() {
        // Add any about page specific functionality here
        console.log('About page loaded');
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new AboutPage();
});