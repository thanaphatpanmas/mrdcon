from pydantic import BaseModel
from typing import List, Optional


class ProjectBase(BaseModel):
    name: str
    functions: List[str]
    components: List[str]


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    name: Optional[str]
    functions: Optional[List[str]]
    components: Optional[List[str]]
    prototype_image: Optional[str]
    doc: Optional[str]
    progress: Optional[int]


class ProjectOut(ProjectBase):
    id: int
    prototype_image: Optional[str]
    doc: Optional[str]
    progress: int

    model_config = {"from_attributes": True}


class AllProjectOut(ProjectBase):
    id: int
    prototype_image: Optional[str]
    progress: int
    is_starred: bool

    model_config = {"from_attributes": True}
