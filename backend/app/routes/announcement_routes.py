from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import AnnouncementCategory
from app.schemas.announcement_schema import AnnouncementListResponse, AnnouncementRead
from app.schemas.job_schema import LookupItem
from app.services import announcement_service

router = APIRouter(tags=["announcements"])


@router.get("/announcements/categories", response_model=list[LookupItem])
def announcement_categories(db: Session = Depends(get_db)) -> list[LookupItem]:
    rows = db.scalars(select(AnnouncementCategory).order_by(AnnouncementCategory.id)).all()
    return [LookupItem(id=r.id, name=r.category_name) for r in rows]


@router.get("/announcements", response_model=AnnouncementListResponse)
def list_announcements(
    db: Session = Depends(get_db),
    category_id: int | None = Query(None, description="Filter by category; omit for all"),
) -> AnnouncementListResponse:
    return announcement_service.list_announcements(db, category_id)


@router.get("/announcements/{announcement_id}", response_model=AnnouncementRead)
def get_announcement(announcement_id: int, db: Session = Depends(get_db)) -> AnnouncementRead:
    item = announcement_service.get_announcement(db, announcement_id)
    if not item:
        raise HTTPException(status_code=404, detail="Announcement not found")
    return item
