from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel

from .settings import Settings


class Health(BaseModel):
    status: Literal["ok"] = "ok"


class ProductInfo(BaseModel):
    id: str
    name: str
    environment: str


def create_app(settings: Settings | None = None) -> FastAPI:
    config = settings if settings is not None else Settings.from_environment()
    application = FastAPI(title="AEO Legal", version="0.1.0")

    @application.get("/healthz", response_model=Health)
    def health() -> Health:
        return Health()

    @application.get("/api/v1/info", response_model=ProductInfo)
    def info() -> ProductInfo:
        return ProductInfo(
            id="aeo-legal",
            name="AEO Legal",
            environment=config.environment,
        )

    return application


app = create_app()
