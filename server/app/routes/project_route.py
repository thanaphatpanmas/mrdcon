from fastapi import APIRouter, Depends, HTTPException, File, UploadFile
from sqlalchemy.orm import Session
from typing import List

import shutil
import uuid
import os

from app.models.models import User
from app.security import get_current_user

from app.schemas.project_schema import ProjectCreate, ProjectUpdate, ProjectOut
from app.crud import project_crud as crud
from app.database.session import get_db
from app.configs.app_config import app_config

router = APIRouter(prefix="/projects", tags=["Projects"])


@router.post("/upload-image/{project_id}")
def upload_project_image(
    project_id: int, file: UploadFile = File(...), db: Session = Depends(get_db)
):
    project = crud.get_project(db, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    ext = os.path.splitext(file.filename)[1]
    filename = f"{uuid.uuid4().hex}{ext}"
    file_path = os.path.join(app_config.STORAGE_PROJECTS_DIR, filename)

    os.makedirs(app_config.STORAGE_PROJECTS_DIR, exist_ok=True)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    project.image_path = file_path
    db.commit()
    db.refresh(project)

    return {"image_path": project.image_path}


@router.post("/", response_model=ProjectOut)
def create_project(
    project_in: ProjectCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return crud.create_project(db, project_in, current_user.id)


@router.get("/user/{user_id}", response_model=List[ProjectOut])
def get_user_projects(
    user_id: int, skip: int = 0, limit: int = 100, db: Session = Depends(get_db)
):
    return crud.get_projects_by_user(db, user_id=user_id, skip=skip, limit=limit)


@router.get("/{project_id}", response_model=ProjectOut)
def get_project(project_id: int, db: Session = Depends(get_db)):
    project = crud.get_project(db, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@router.put("/{project_id}", response_model=ProjectOut)
def update_project(
    project_id: int, project_in: ProjectUpdate, db: Session = Depends(get_db)
):
    project = crud.update_project(db, project_id, project_in)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@router.delete("/{project_id}")
def delete_project(project_id: int, db: Session = Depends(get_db)):
    success = crud.delete_project(db, project_id)
    if not success:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project deleted"}
