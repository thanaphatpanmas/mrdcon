from fastapi import APIRouter, Depends, HTTPException, File, UploadFile, Form
from sqlalchemy.orm import Session
from typing import List

import os

from app.models.models import User
from app.security import get_current_user

from app.schemas.project_schema import (
    ProjectCreate,
    ProjectUpdate,
    ProjectOut,
    AllProjectOut,
)
from app.crud import project_crud as crud
from app.database.session import get_db

from app.services.gemini_service import GeminiService

router = APIRouter(prefix="/projects", tags=["Projects"])

# TODO: POST เก็บข้อมูล name, functions, components, prototype_image ลงฐานข้อมูล เมื่อเก็บข้อมูลเสร็จ อัพเดต progress และเรียกใช้ GeminiService ส่งข้อมูล name, functions, components, prototype_image ให้ gemini จากนั้น gemini จะส่งข้อมูลเป็น text กลับมา นำ text มาเก็บเป็น doc เป็นอัน POST สำเร็จ
# TODO: PUT แก้ไขข้อมูลได้และเรียกใช้ GeminiService ส่งข้อมูล name, functions, components, prototype_image ให้ gemini จากนั้น gemini จะส่งข้อมูลเป็น text กลับมา เป็นอัน PUT สำเร็จ
# TODO: API สำหรับนำข้อมูล doc


@router.post("/", response_model=ProjectOut)
async def create_project(
    name: str = Form(...),
    functions: List[str] = Form(...),
    components: List[str] = Form(...),
    prototype_image: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # 1. อ่านข้อมูลรูป
    ext = prototype_image.filename.split(".")[-1]
    image_bytes = await prototype_image.read()

    # 2. เตรียม path สำหรับเซฟไฟล์ในเครื่อง (filesystem path, no leading slash)
    user_folder = f"storage/{current_user.id}"
    os.makedirs(user_folder, exist_ok=True)
    filename = f"prototype_image.{ext}"
    file_path = os.path.join(user_folder, filename)

    # 3. เซฟไฟล์ลง storage
    with open(file_path, "wb") as f:
        f.write(image_bytes)

    # 4. สร้าง Project
    project_data = ProjectCreate(name=name, functions=functions, components=components)
    project = crud.create_project(db, project_in=project_data, user_id=current_user.id)

    # 5. กำหนด prototype_image ให้มี / นำหน้า เพื่อใช้ใน URL (อ่านผ่านเว็บได้)
    project.prototype_image = "/" + file_path.replace(
        "\\", "/"
    )  # ป้องกัน path ผิด format ใน Windows ด้วย

    project.progress = 66
    db.commit()

    # 6. เรียก Gemini
    service = GeminiService(name, functions, components, image_bytes)
    result = await service.call_gemini()

    # 7. อัพเดต doc และ progress
    project.doc = result
    project.progress = 83
    db.commit()
    db.refresh(project)

    return project


# @router.post("/", response_model=ProjectOut)
# def _create_project(
#     project_in: ProjectCreate,
#     db: Session = Depends(get_db),
#     current_user: User = Depends(get_current_user),
# ):
#     return crud.create_project(db, project_in, current_user.id)


@router.get(
    "/user/{user_id}",
    response_model=List[AllProjectOut],
)
def get_user_projects(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return crud.get_projects_by_user(
        db, user_id=current_user.id, skip=skip, limit=limit
    )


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
