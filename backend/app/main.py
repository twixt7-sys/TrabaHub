import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routes import announcement_routes, auth_routes, job_routes, profile_routes

logging.basicConfig(level=logging.INFO)

app = FastAPI(title="TrabaHub API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin, "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(job_routes.router)
app.include_router(announcement_routes.router)
app.include_router(profile_routes.router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
