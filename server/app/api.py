from fastapi import APIRouter
from app.routes import (
    gemini_route,
    auth_route,
    project_route,
    component_route,
    standard_route,
)

api_router = APIRouter()

api_router.include_router(gemini_route.router)
api_router.include_router(auth_route.router)
api_router.include_router(project_route.router)
api_router.include_router(component_route.router)
api_router.include_router(standard_route.router)
