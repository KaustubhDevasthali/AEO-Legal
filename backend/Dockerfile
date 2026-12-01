FROM python:3.11-slim

ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
WORKDIR /app

COPY pyproject.toml LICENSE ./
COPY src/ ./src/
RUN pip install --no-cache-dir . \
    && useradd --system --uid 10001 aeo

USER 10001
EXPOSE 8000
CMD ["python", "-m", "uvicorn", "aeo_legal.main:app", "--host", "0.0.0.0", "--port", "8000"]
