from fastapi import APIRouter

from app.configs.app_config import app_config

api_router = APIRouter()

# if app_config.ENVIRONMENT == "local":
