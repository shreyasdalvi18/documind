
from fastapi import FastAPI

app = FastAPI(
    title="DocuMind API",
    description="AI-powered document question-answering platform",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to DocuMind API"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "documind"
    }
