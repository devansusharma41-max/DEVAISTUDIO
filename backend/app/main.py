from fastapi import FastAPI

app = FastAPI(
    title="Dev AI Studio API",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "status": "success",
        "message": "Dev AI Studio Backend is running!"
    }

@app.get("/health")
def health():
    return {"healthy": True}
