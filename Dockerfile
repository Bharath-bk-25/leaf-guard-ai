FROM node:20-slim AS frontend-build

WORKDIR /app/leafguard-ai
COPY leafguard-ai/package.json leafguard-ai/package-lock.json ./
RUN npm ci
COPY leafguard-ai/ ./
RUN npm run build

FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=7860

WORKDIR /app
COPY Backend/req.txt /app/Backend/req.txt
RUN pip install --no-cache-dir -r /app/Backend/req.txt
COPY Backend/ /app/Backend/
COPY --from=frontend-build /app/leafguard-ai/dist /app/leafguard-ai/dist

EXPOSE 7860
CMD ["sh", "-c", "cd /app/Backend && exec uvicorn app:app --host 0.0.0.0 --port ${PORT:-7860}"]
