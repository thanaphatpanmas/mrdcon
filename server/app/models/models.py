from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    ForeignKey,
    Text,
    TIMESTAMP,
)
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import relationship

from app.database.base import Base


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    password_hash = Column(String, nullable=False)
    profile_image = Column(String)
    created_at = Column(TIMESTAMP)

    projects = relationship("Project", back_populates="user")


class Project(Base):
    __tablename__ = "projects"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    functions = Column(ARRAY(Text), nullable=False)
    components = Column(ARRAY(Text), nullable=False)
    prototype_image = Column(String)
    doc = Column(Text)
    is_starred = Column(Boolean, default=False)
    progress = Column(Integer, default=0)
    created_at = Column(TIMESTAMP)

    user = relationship("User", back_populates="projects")
