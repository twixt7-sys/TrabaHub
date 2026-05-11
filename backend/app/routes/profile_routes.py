from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.schemas.user_schema import ProfileRead, ProfileUpdate
from app.services import profile_service
from app.utils.security import get_current_user

router = APIRouter(tags=["profile"])


@router.get("/profile", response_model=ProfileRead)
def read_profile(current: User = Depends(get_current_user)) -> ProfileRead:
    return profile_service.get_profile(current)


@router.put("/profile", response_model=ProfileRead)
def update_profile(
    payload: ProfileUpdate,
    db: Session = Depends(get_db),
    current: User = Depends(get_current_user),
) -> ProfileRead:
    return profile_service.update_profile(db, current, payload)
