from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.schemas.component_schema import ComponentCreate, ComponentUpdate, ComponentOut
from app.crud import component_crud as crud
from app.database.session import get_db

router = APIRouter(prefix="/components", tags=["Components"])


@router.post("/", response_model=ComponentOut)
def create_component(component_in: ComponentCreate, db: Session = Depends(get_db)):
    return crud.create_component(db, component_in)


@router.get("/", response_model=List[ComponentOut])
def read_components(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_all_components(db, skip=skip, limit=limit)


@router.get("/{component_id}", response_model=ComponentOut)
def read_component(component_id: int, db: Session = Depends(get_db)):
    component = crud.get_component(db, component_id)
    if not component:
        raise HTTPException(status_code=404, detail="Component not found")
    return component


@router.put("/{component_id}", response_model=ComponentOut)
def update_component(
    component_id: int, component_in: ComponentUpdate, db: Session = Depends(get_db)
):
    updated = crud.update_component(db, component_id, component_in)
    if not updated:
        raise HTTPException(status_code=404, detail="Component not found")
    return updated


@router.delete("/{component_id}")
def delete_component(component_id: int, db: Session = Depends(get_db)):
    success = crud.delete_component(db, component_id)
    if not success:
        raise HTTPException(status_code=404, detail="Component not found")
    return {"message": "Deleted successfully"}
