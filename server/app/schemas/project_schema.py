from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ProjectBase(BaseModel):
    name: str
    description: str
    is_starred: Optional[bool] = False
    progress: Optional[int] = 0
    image_path: Optional[str] = None


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(ProjectBase):
    pass


class ProjectOut(ProjectBase):
    id: int
    user_id: int
    created_at: Optional[datetime]

    model_config = {"from_attributes": True}
