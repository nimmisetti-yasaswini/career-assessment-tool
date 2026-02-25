# Career Assessment Tool - React Version

A modern web-based platform built with React that helps students discover their strengths, interests, and suitable career paths through assessments and personality tests.

## Features

### Student Features
- Take career assessments and personality tests
- View personalized results with top strengths
- Get career recommendations based on assessment scores
- Explore detailed career information including skills and education requirements

### Admin Features
- Create and manage assessment tests
- Add/edit/delete questions with categories
- Manage career database with descriptions, skills, and requirements
- View all student assessment results

## Tech Stack
- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express
- **Storage**: JSON files (file-based database)

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Both Server and React App**
   ```bash
   npm run dev
   ```

   Or run separately:
   ```bash
   # Terminal 1 - Backend Server
   npm run server

   # Terminal 2 - React App
   npm start
   ```

3. **Access the Application**
   - React App: http://localhost:3000
   - Backend API: http://localhost:3001

## Project Structure
```
├── server.js              # Express API server (port 3001)
├── package.json           # Dependencies
├── data/                  # JSON data storage
│   ├── assessments.json   # Assessment tests
│   ├── careers.json       # Career information
│   └── results.json       # Student results
├── src/                   # React source code
│   ├── App.js            # Main app with routing
│   ├── App.css           # Styling
│   ├── index.js          # React entry point
│   ├── pages/
│   │   ├── Student.js    # Student interface
│   │   └── Admin.js      # Admin dashboard
│   └── components/
│       ├── AssessmentManager.js
│       ├── CareerManager.js
│       └── ResultsViewer.js
└── public/
    └── index.html        # HTML template
```

## API Endpoints

### Student Endpoints
- `GET /api/assessments` - Get all assessments
- `POST /api/submit-assessment` - Submit assessment answers
- `GET /api/result/:id` - Get result by ID
- `GET /api/careers` - Get all careers

### Admin Endpoints
- `POST /api/admin/assessment` - Create assessment
- `PUT /api/admin/assessment/:id` - Update assessment
- `DELETE /api/admin/assessment/:id` - Delete assessment
- `POST /api/admin/career` - Create career
- `PUT /api/admin/career/:id` - Update career
- `DELETE /api/admin/career/:id` - Delete career
- `GET /api/admin/results` - Get all results

## How It Works

1. **Students** enter their name and select an assessment
2. Answer questions rated on a scale (each question belongs to a category)
3. System calculates scores for each category (Analytical, Creative, Social, Technical, Organizational)
4. Top 3 categories are identified as student's strengths
5. Career recommendations are matched based on these categories
6. Results include personalized career paths with detailed information

## Sample Data Included
- 2 pre-configured assessments (Personality & Skills tests)
- 10 career paths across various fields
- Categories: Analytical, Creative, Social, Technical, Organizational

## React Components

### Pages
- **Student**: Main student interface with assessment taking and results viewing
- **Admin**: Admin dashboard with tabbed interface

### Components
- **AssessmentManager**: CRUD operations for assessments
- **CareerManager**: CRUD operations for careers
- **ResultsViewer**: Display all student results

## Future Enhancements
- User authentication with JWT
- Database integration (MongoDB/PostgreSQL)
- Advanced analytics dashboard
- Email notifications
- PDF report generation
- More assessment types
- Dark mode support
