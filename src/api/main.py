from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.api.config import settings
from src.api.lifespan import lifespan
from src.api.routes import router


def create_app():
    app = FastAPI(lifafe=lifespan)

    app.include_router(router)
    app.state.settings = settings
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # В продакшене укажите конкретные домены
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    return app
