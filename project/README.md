# AI Resume Analyzer

A frontend application for analyzing resumes using AI, built as part of Advanced Object-Oriented Programming (AOOP) course.

## Project Structure

```
Aoop/
├── public/
│   ├── index.html          # Landing page
│   ├── login.html          # Login page
│   ├── register.html       # Registration page
│   ├── upload.html         # Resume upload page
│   ├── result.html         # Analysis result page
│   ├── about.html          # About project page
│   ├── custom.css          # Global styles
│   └── images/             # UI assets
├── src/
│   ├── pages/
│   │   ├── project_index.js      # Index page logic
│   │   ├── project_login.js      # Login page logic
│   │   ├── project_register.js   # Register page logic
│   │   ├── project_upload.js     # Upload page logic
│   │   ├── project_result.js     # Result page logic
│   │   └── project_about.js      # About page logic
│   ├── styles/
│   │   ├── project_index.css     # Index page styles
│   │   ├── project_login.css     # Login page styles
│   │   ├── project_register.css  # Register page styles
│   │   ├── project_upload.css    # Upload page styles
│   │   ├── project_result.css    # Result page styles
│   │   └── project_about.css     # About page styles
│   └── lib/
│       └── api.js                # API communication
└── README.md                     # This file
```

## Features

- **Resume Upload**: Upload PDF or DOCX resumes for analysis
- **AI Analysis**: Get resume scores, extracted skills, and improvement suggestions
- **User Authentication**: Login and registration functionality
- **Responsive Design**: Mobile-friendly interface
- **Modular Architecture**: Object-oriented JavaScript structure

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Object-Oriented Programming principles

## Backend Integration

The frontend uses mock API calls for demonstration purposes. No backend required.

## Getting Started

1. Open `public/index.html` in a web browser
2. Navigate through the application
3. Upload a resume on the upload page to see mock analysis results

## Development

- Page-specific logic is in `src/pages/`
- Styles are in `src/styles/`
- API calls are mocked in `src/lib/api.js`

## Notes

- This is a frontend-only project for AOOP demonstration
- All data is simulated for educational purposes
- Designed for Advanced Object-Oriented Programming course