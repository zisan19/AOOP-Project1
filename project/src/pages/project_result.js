// project_result.js - Handles result display functionality

class ResultDisplay {
    constructor() {
        this.resultContent = document.getElementById('result-content');
        this.overallScore = document.getElementById('overall-score');
        this.extractedSkills = document.getElementById('extracted-skills');
        this.missingSkills = document.getElementById('missing-skills');
        this.suggestionsList = document.getElementById('suggestions-list');
        this.downloadBtn = document.getElementById('download-report');
        this.init();
    }

    init() {
        this.loadResults();
        this.downloadBtn.addEventListener('click', this.downloadReport.bind(this));
    }

    loadResults() {
        // Get data from URL parameter (simulated)
        const urlParams = new URLSearchParams(window.location.search);
        const dataParam = urlParams.get('data');

        if (dataParam) {
            const data = JSON.parse(decodeURIComponent(dataParam));
            this.displayResults(data);
        } else {
            // For demo, load sample data
            this.loadSampleData();
        }
    }

    displayResults(data) {
        this.overallScore.textContent = data.score + '%';

        this.extractedSkills.innerHTML = data.extractedSkills.map(skill =>
            `<span class="skill-tag">${skill}</span>`
        ).join('');

        this.missingSkills.innerHTML = data.missingSkills.map(skill =>
            `<span class="skill-tag missing">${skill}</span>`
        ).join('');

        this.suggestionsList.innerHTML = data.suggestions.map(suggestion =>
            `<li>${suggestion}</li>`
        ).join('');
    }

    loadSampleData() {
        const sampleData = {
            score: 75,
            extractedSkills: ['JavaScript', 'HTML', 'CSS', 'React', 'Node.js'],
            missingSkills: ['Python', 'SQL', 'Git'],
            suggestions: [
                'Add more technical skills to your resume.',
                'Include quantifiable achievements.',
                'Tailor your resume for specific job applications.'
            ]
        };
        this.displayResults(sampleData);
    }

    downloadReport() {
        // Simple download functionality
        const reportContent = `
Resume Analysis Report

Overall Score: ${this.overallScore.textContent}

Extracted Skills: ${Array.from(this.extractedSkills.children).map(span => span.textContent).join(', ')}

Missing Skills: ${Array.from(this.missingSkills.children).map(span => span.textContent).join(', ')}

Suggestions:
${Array.from(this.suggestionsList.children).map(li => '- ' + li.textContent).join('\n')}
        `;

        const blob = new Blob([reportContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'resume_analysis_report.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new ResultDisplay();
});