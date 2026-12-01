from asyncio import run

from fastapi import FastAPI
from httpx import ASGITransport, AsyncClient, Response

from aeo_legal.main import app, create_app


async def get(application: FastAPI, path: str) -> Response:
    transport = ASGITransport(app=application)
    async with AsyncClient(transport=transport, base_url="http://testserver") as client:
        return await client.get(path)


def test_health() -> None:
    response = run(get(app, "/healthz"))

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_product_info_uses_environment(monkeypatch) -> None:
    monkeypatch.setenv("AEO_ENVIRONMENT", "test")
    response = run(get(create_app(), "/api/v1/info"))

    assert response.status_code == 200
    assert response.json() == {
        "id": "aeo-legal",
        "name": "AEO Legal",
        "environment": "test",
    }
