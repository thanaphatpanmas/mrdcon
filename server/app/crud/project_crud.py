from sqlalchemy.orm import Session
from app.models.models import Project
from app.schemas.project_schema import ProjectCreate, ProjectUpdate


def create_project(db: Session, project_in: ProjectCreate, user_id: int) -> Project:
    project = Project(**project_in.dict(), user_id=user_id) 
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


def get_project(db: Session, project_id: int) -> Project:
    return db.query(Project).filter(Project.id == project_id).first()


def get_projects_by_user(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    return (
        db.query(Project)
        .filter(Project.user_id == user_id)
        .offset(skip)
        .limit(limit)
        .all()
    )


def update_project(db: Session, project_id: int, project_in: ProjectUpdate) -> Project:
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        return None
    for field, value in project_in.dict(exclude_unset=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


def delete_project(db: Session, project_id: int) -> bool:
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        return False
    db.delete(project)
    db.commit()
    return True
