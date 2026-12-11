FROM node:22-alpine AS frontend
WORKDIR /build/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM python:3.11-slim AS web
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
COPY --from=frontend /build/frontend/dist ./frontend/dist
EXPOSE 5000
CMD ["waitress-serve", "--listen=0.0.0.0:5000", "app:app"]

FROM python:3.11-slim AS voice-agent
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1
COPY requirements.txt ./requirements-app.txt
COPY voice_agent/requirements.txt ./requirements-voice.txt
RUN pip install --no-cache-dir -r requirements-app.txt -r requirements-voice.txt
COPY app.py ./
COPY voice_agent/ ./voice_agent/
CMD ["python", "voice_agent/agent.py", "start"]
