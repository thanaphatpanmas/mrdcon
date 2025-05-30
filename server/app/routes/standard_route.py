from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.schemas.standard_schema import StandardCreate, StandardUpdate, StandardOut
from app.crud import standard_crud as crud
from app.database.session import get_db

router = APIRouter(prefix="/standards", tags=["Standards"])


@router.post("/", response_model=StandardOut)
def create_standard(standard_in: StandardCreate, db: Session = Depends(get_db)):
    return crud.create_standard(db, standard_in)


@router.get("/", response_model=List[StandardOut])
def read_standards(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_all_standards(db, skip=skip, limit=limit)


@router.get("/{standard_id}", response_model=StandardOut)
def read_standard(standard_id: int, db: Session = Depends(get_db)):
    standard = crud.get_standard(db, standard_id)
    if not standard:
        raise HTTPException(status_code=404, detail="Standard not found")
    return standard


@router.put("/{standard_id}", response_model=StandardOut)
def update_standard(
    standard_id: int, standard_in: StandardUpdate, db: Session = Depends(get_db)
):
    updated = crud.update_standard(db, standard_id, standard_in)
    if not updated:
        raise HTTPException(status_code=404, detail="Standard not found")
    return updated


@router.delete("/{standard_id}")
def delete_standard(standard_id: int, db: Session = Depends(get_db)):
    success = crud.delete_standard(db, standard_id)
    if not success:
        raise HTTPException(status_code=404, detail="Standard not found")
    return {"message": "Deleted successfully"}
