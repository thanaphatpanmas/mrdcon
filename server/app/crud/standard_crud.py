from sqlalchemy.orm import Session
from app.models.models import Standard
from app.schemas.standard_schema import StandardCreate, StandardUpdate


def create_standard(db: Session, standard_in: StandardCreate) -> Standard:
    standard = Standard(**standard_in.dict())
    db.add(standard)
    db.commit()
    db.refresh(standard)
    return standard


def get_standard(db: Session, standard_id: int) -> Standard:
    return db.query(Standard).filter(Standard.id == standard_id).first()


def get_all_standards(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Standard).offset(skip).limit(limit).all()


def update_standard(
    db: Session, standard_id: int, standard_in: StandardUpdate
) -> Standard:
    standard = db.query(Standard).filter(Standard.id == standard_id).first()
    if not standard:
        return None
    for field, value in standard_in.dict(exclude_unset=True).items():
        setattr(standard, field, value)
    db.commit()
    db.refresh(standard)
    return standard


def delete_standard(db: Session, standard_id: int) -> bool:
    standard = db.query(Standard).filter(Standard.id == standard_id).first()
    if not standard:
        return False
    db.delete(standard)
    db.commit()
    return True
