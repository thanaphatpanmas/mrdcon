from typing import Any, Literal, Annotated
from pydantic import (
    AnyUrl,
    PostgresDsn,
    computed_field,
    BeforeValidator,
)
from pydantic_core import MultiHostUrl
from pydantic_settings import BaseSettings, SettingsConfigDict


def parse_cors(v: Any) -> list[str] | str:
    if isinstance(v, str) and not v.startswith("["):
        return [i.strip() for i in v.split(",")]
    elif isinstance(v, list | str):
        return v
    raise ValueError(v)


class AppConfig(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")

    ENVIRONMENT: Literal["local", "staging", "production"] = "local"
    PROJECT_NAME: str
    API_STR: str
    SECRET_KEY: str
    SECRET_KEY: str
    ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int

    FRONTEND_URL: str
    BACKEND_URL: Annotated[list[AnyUrl] | str, BeforeValidator(parse_cors)] = []

    GEMINI_API_KEY: str
    GEMINI_MODEL: str = "gemini-1.5-flash"

    PROMPT_TEMPLATE: str = "prompt_template.txt"

    POSTGRES_SERVER: str = "localhost"
    POSTGRES_PORT: int = 5432
    POSTGRES_DB: str
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str

    STORAGE_PROJECTS_DIR: str = "storage/projects"

    @computed_field
    @property
    def all_cors_origins(self) -> list[str]:
        origins = (
            self.BACKEND_URL
            if isinstance(self.BACKEND_URL, list)
            else [self.BACKEND_URL]
        )
        return [str(o).rstrip("/") for o in origins] + [self.FRONTEND_URL.rstrip("/")]

    @computed_field  # type: ignore[prop-decorator]
    @property
    def SQLALCHEMY_DATABASE_URI(self) -> PostgresDsn:
        return MultiHostUrl.build(
            scheme="postgresql+psycopg",
            username=self.POSTGRES_USER,
            password=self.POSTGRES_PASSWORD,
            host=self.POSTGRES_SERVER,
            port=self.POSTGRES_PORT,
            path=self.POSTGRES_DB,
        )


app_config = AppConfig()
