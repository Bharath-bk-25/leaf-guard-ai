---
title: Leaf Guard AI
sdk: docker
app_port: 7860
---

# Leaf Guard AI

Leaf Guard AI is a React/Vite frontend with a FastAPI service that classifies
coconut leaf images using the included TensorFlow model.

## Deploy to Hugging Face Spaces

1. Create a new Space and select **Docker** as its SDK.
2. Push this repository's `main` branch to the Space's Git repository.
3. Wait for the Docker build to finish. The API loads the model during startup,
   which may take a few minutes.
4. Open the Space URL; the frontend and `/api` endpoints are served from the
   same origin.

The Space uses port `7860`. For local development, run the API from `Backend`
with `uvicorn app:app --reload --port 8000`, then run the frontend from
`leafguard-ai` with `npm ci` and `npm run dev`. The Vite development server
proxies `/api` requests to the local API.

The frontend can also target a separately hosted API by setting
`VITE_API_URL` to that API's base URL at build time.
