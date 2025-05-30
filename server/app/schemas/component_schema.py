from pydantic import BaseModel
from typing import Optional


class ComponentBase(BaseModel):
    component_code: str
    component_name: str
    description: Optional[str] = None
    image_path: Optional[str] = None


class ComponentCreate(ComponentBase):
    pass


class ComponentUpdate(ComponentBase):
    pass


class ComponentOut(ComponentBase):
    id: int

    model_config = {"from_attributes": True}
