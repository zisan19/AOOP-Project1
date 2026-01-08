// api.js - Mock API for frontend demonstration

class API {
    static async uploadResume(file) {
        // Simulate upload delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Return mock analysis result
        return {
            score: Math.floor(Math.random() * 40) + 60, // 60-100
            extractedSkills: ['JavaScript', 'HTML', 'CSS', 'React', 'Node.js', 'Python', 'SQL'],
            missingSkills: ['Docker', 'Kubernetes', 'AWS'],
            suggestions: [
                'Consider adding more cloud technologies.',
                'Include personal projects to showcase skills.',
                'Quantify your achievements with metrics.'
            ]
        };
    }

    static async getAnalysisResult(analysisId) {
        // Mock get result
        return this.uploadResume(null); // Same as upload for demo
    }

    static async login(credentials) {
        // Mock login
        await new Promise(resolve => setTimeout(resolve, 1000));
        return { success: true, token: 'mock-token' };
    }

    static async register(userData) {
        // Mock register
        await new Promise(resolve => setTimeout(resolve, 1000));
        return { success: true };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
}