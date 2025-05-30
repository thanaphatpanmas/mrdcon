from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    ForeignKey,
    Text,
    Date,
    TIMESTAMP,
)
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
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String, nullable=False)
    description = Column(String, nullable=False)
    is_starred = Column(Boolean, default=False)
    progress = Column(Integer, default=0)
    image_path = Column(String)
    created_at = Column(TIMESTAMP)

    user = relationship("User", back_populates="projects")
    project_components = relationship("ProjectComponent", back_populates="project")


class Component(Base):
    __tablename__ = "components"
    id = Column(Integer, primary_key=True)
    component_code = Column(String, unique=True)
    component_name = Column(String)
    description = Column(Text)
    image_path = Column(String)

    component_standards = relationship("ComponentStandard", back_populates="component")


class ProjectComponent(Base):
    __tablename__ = "project_components"
    id = Column(Integer, primary_key=True)
    project_id = Column(Integer, ForeignKey("projects.id"))
    component_id = Column(Integer, ForeignKey("components.id"))
    added_at = Column(TIMESTAMP)

    project = relationship("Project", back_populates="project_components")
    component = relationship("Component")
    answers = relationship("StandardAnswer", back_populates="project_component")


class Standard(Base):
    __tablename__ = "standards"
    id = Column(Integer, primary_key=True)
    source = Column(String)  # IEC, ISO, etc.
    code = Column(String)
    clause = Column(String)
    title = Column(String)
    description = Column(Text)
    version = Column(String)
    published_date = Column(Date)
    reference_link = Column(String)

    questions = relationship("StandardQuestion", back_populates="standard")
    component_standards = relationship("ComponentStandard", back_populates="standard")


class ComponentStandard(Base):
    __tablename__ = "component_standards"
    id = Column(Integer, primary_key=True)
    component_id = Column(Integer, ForeignKey("components.id"))
    standard_id = Column(Integer, ForeignKey("standards.id"))
    notes = Column(Text)

    component = relationship("Component", back_populates="component_standards")
    standard = relationship("Standard", back_populates="component_standards")


class StandardQuestion(Base):
    __tablename__ = "standard_questions"
    id = Column(Integer, primary_key=True)
    standard_id = Column(Integer, ForeignKey("standards.id"))
    question = Column(Text, nullable=False)
    type = Column(String, default="text")  # text, checkbox, file, etc.
    is_required = Column(Boolean, default=True)

    standard = relationship("Standard", back_populates="questions")
    answers = relationship("StandardAnswer", back_populates="question")


class StandardAnswer(Base):
    __tablename__ = "standard_answers"
    id = Column(Integer, primary_key=True)
    question_id = Column(Integer, ForeignKey("standard_questions.id"))
    project_component_id = Column(Integer, ForeignKey("project_components.id"))
    answer = Column(Text)
    file_path = Column(String)
    answered_at = Column(TIMESTAMP)

    question = relationship("StandardQuestion", back_populates="answers")
    project_component = relationship("ProjectComponent", back_populates="answers")
