from pydantic import BaseModel
from datetime import date
from typing import Optional


class StandardBase(BaseModel):
    source: str
    code: str
    clause: str
    title: str
    description: Optional[str] = None
    version: str
    published_date: Optional[date] = None
    reference_link: Optional[str] = None


class StandardCreate(StandardBase):
    pass


class StandardUpdate(StandardBase):
    pass


class StandardOut(StandardBase):
    id: int

    model_config = {"from_attributes": True}
