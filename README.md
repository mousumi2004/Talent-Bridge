# Talent Bridge

Talent Bridge is a full-stack placement and recruitment platform that connects students, universities, and companies. The application provides role-based dashboards, profile management, job posting, candidate search, resume analysis, skill assessment, interview preparation, notifications, and placement analytics.

## Overview

The project is organized into three main parts:

- `frontend/`: React application for students, companies, and university users.
- `backend/`: Node.js and Express API server with MongoDB models, authentication, dashboards, jobs, assessments, notifications, and analytics.
- Root-level Python services: AI-assisted resume analysis, skill assessment, candidate matching, Streamlit demos, and vector-search based matching utilities.

## Key Features

- Role-based access for students, companies, and universities.
- Student profile, resume, skills, job search, assessments, and interview-prep flows.
- Company dashboard for job posting, candidate search, interviews, and analytics.
- University dashboard for students, placements, batch upload, and recruitment analytics.
- Resume analysis and enhancement using AI services.
- Skill assessment generation and answer evaluation.
- Candidate matching using skills, embeddings, and vector search.
- Notifications and WebSocket support for real-time university updates.

## Tech Stack

- Frontend: React, React Router, Tailwind CSS, Material UI, Axios, Recharts.
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, Multer, WebSocket.
- AI and data services: Python, FastAPI, Streamlit, SentenceTransformers, Weaviate, Pandas, PyMuPDF, Mammoth, Google Generative AI, OpenAI.
- Data stores: MongoDB for application data, vector storage for candidate matching.

## Project Structure

```text
.
├── frontend/              # React client application
├── backend/               # Express API server
├── agents/                # Python AI agents for evaluation and resume analysis
├── services/              # Python services for resume and skill assessment workflows
├── utils/                 # Prompt templates and helpers
├── chroma_data/           # Local vector database files
├── main.py                # FastAPI service for AI and candidate matching endpoints
├── streamlit_app.py       # Streamlit demo for skill assessment and resume review
├── weaviate_service.py    # Weaviate candidate matching service
├── sorting_app.py         # Candidate sorting app
└── requirements.txt       # Python dependencies
```

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.10 or newer
- MongoDB instance
- API keys for the AI services used by the backend and Python services

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

The backend runs on `http://localhost:5000` by default.

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend runs on `http://localhost:3000` and is configured to call the backend at `http://localhost:5000/api`.

### Python AI Services

Install the Python dependencies from the repository root:

```bash
pip install -r requirements.txt
```

Set Python service environment variables as needed:

```env
WEAVIATE_CLUSTER_URL=your_weaviate_cluster_url
WEAVIATE_API_KEY=your_weaviate_api_key
GEMINI_API_KEY=your_gemini_api_key
```

Run the FastAPI service:

```bash
uvicorn main:app --reload
```

Run the Streamlit demo:

```bash
streamlit run streamlit_app.py
```

## Main Backend API Areas

- `/api/auth`: authentication and registration.
- `/api/profile`: profile management.
- `/api/jobs`: job posting and job search.
- `/api/assessments`: assessments and assessment results.
- `/api/analytics`: analytics dashboards.
- `/api/notifications`: notifications.
- `/api/ai`: AI integration endpoints.
- `/api/interviews`: interview workflows.
- `/api/skills`: skill management.
- `/api/university`: university dashboard and placement workflows.
- `/api/student`: student-specific workflows.

## Notes

- The repository contains frontend, backend, and Python AI code in one project.
- Some Python modules reference external AI/vector services, so those services must be configured before the AI workflows can run end to end.
- The backend requires `JWT_SECRET` and `MONGODB_URI` to start successfully.
