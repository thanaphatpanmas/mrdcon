from pydantic import BaseModel, EmailStr
from typing import Optional


class UserBase(BaseModel):
    name: str
    email: EmailStr
    profile_image: Optional[str] = None


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserOut(UserBase):
    id: int

    model_config = {"from_attributes": True}
