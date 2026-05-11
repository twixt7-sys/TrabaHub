from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models import User
from app.schemas.user_schema import ProfileRead, ProfileUpdate


def get_profile(user: User) -> ProfileRead:
    return ProfileRead.model_validate(user)


def update_profile(db: Session, user: User, data: ProfileUpdate) -> ProfileRead:
    if data.email is not None and data.email != user.email:
        exists = db.query(User).filter(User.email == str(data.email), User.id != user.id).first()
        if exists:
            raise HTTPException(status_code=400, detail="Email already in use")
        user.email = str(data.email)
    if data.full_name is not None:
        user.full_name = data.full_name
    if data.birthdate is not None:
        user.birthdate = data.birthdate
    if data.gender is not None:
        user.gender = data.gender
    if data.phone_number is not None:
        user.phone_number = data.phone_number
    if data.home_address is not None:
        user.home_address = data.home_address
    db.add(user)
    db.commit()
    db.refresh(user)
    return ProfileRead.model_validate(user)
