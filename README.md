# Quantum Algorithm Explorer

Interactive quantum computing platform with a React + Tailwind frontend and a FastAPI backend that wraps the existing Qiskit notebook implementations.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- FastAPI
- Qiskit
- Qiskit Aer

## Project Layout

- `quantum-algorithm-explorer/frontend/` - frontend app
- `quantum-algorithm-explorer/backend/` - Python API server
- `learn_qiskit/projects/Project1/Algorithms/` - source notebooks that inspired the backend refactor
- `quantum-algorithm-explorer/backend/notebooks/` - runtime notebooks executed by the API

## Run Locally

### Backend

1. Open a terminal in `quantum-algorithm-explorer/backend`
2. Create and activate a virtual environment
3. Install dependencies: `pip install -r requirements.txt`
4. Start the API: `uvicorn app:app --reload --port 8001`

### Frontend

1. Open a terminal in `quantum-algorithm-explorer/frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file from `.env.example` if needed
4. Start the UI: `npm run dev`

## API Routes

- `POST /grover`
- `POST /deutsch-jozsa`
- `POST /teleportation`

Each route accepts JSON input, runs the matching Qiskit circuit, saves circuit and histogram images under `backend/static/`, and returns response data for the frontend.

The backend executes notebook-compatible runtime modules in `backend/notebooks/` for each request, injecting the user inputs and returning the resulting circuit images and measurement counts.

If port `8000` is already occupied in your environment, use `8001` for the backend and update `VITE_API_BASE_URL` accordingly.

## Response Shape

The backend returns a JSON payload with:

- `success`
- `description`
- `circuit_image`
- `histogram_image`
- `counts`
- `result`
- `complexity`
- `applications`

