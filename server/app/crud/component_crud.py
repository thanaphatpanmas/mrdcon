from sqlalchemy.orm import Session
from app.models.models import Component
from app.schemas.component_schema import ComponentCreate, ComponentUpdate


def create_component(db: Session, component_in: ComponentCreate) -> Component:
    component = Component(**component_in.dict())
    db.add(component)
    db.commit()
    db.refresh(component)
    return component


def get_component(db: Session, component_id: int) -> Component:
    return db.query(Component).filter(Component.id == component_id).first()


def get_all_components(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Component).offset(skip).limit(limit).all()


def update_component(
    db: Session, component_id: int, component_in: ComponentUpdate
) -> Component:
    component = db.query(Component).filter(Component.id == component_id).first()
    if not component:
        return None
    for field, value in component_in.dict(exclude_unset=True).items():
        setattr(component, field, value)
    db.commit()
    db.refresh(component)
    return component


def delete_component(db: Session, component_id: int) -> bool:
    component = db.query(Component).filter(Component.id == component_id).first()
    if not component:
        return False
    db.delete(component)
    db.commit()
    return True
