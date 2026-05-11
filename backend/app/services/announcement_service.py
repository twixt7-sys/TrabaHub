from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.models import Announcement
from app.schemas.announcement_schema import AnnouncementListResponse, AnnouncementRead


def list_announcements(db: Session, category_id: int | None) -> AnnouncementListResponse:
    q = select(Announcement).options(joinedload(Announcement.category))
    if category_id is not None:
        q = q.where(Announcement.category_id == category_id)
    q = q.order_by(Announcement.date_published.desc(), Announcement.id.desc())
    rows = db.scalars(q).unique().all()
    items = [
        AnnouncementRead(
            id=a.id,
            title=a.title,
            date_published=a.date_published,
            event_date=a.event_date,
            location=a.location,
            caption=a.caption,
            category_id=a.category_id,
            category_name=a.category.category_name,
            created_at=a.created_at,
        )
        for a in rows
    ]
    return AnnouncementListResponse(items=items, total=len(items))


def get_announcement(db: Session, announcement_id: int) -> AnnouncementRead | None:
    a = (
        db.query(Announcement)
        .options(joinedload(Announcement.category))
        .filter(Announcement.id == announcement_id)
        .first()
    )
    if not a:
        return None
    return AnnouncementRead(
        id=a.id,
        title=a.title,
        date_published=a.date_published,
        event_date=a.event_date,
        location=a.location,
        caption=a.caption,
        category_id=a.category_id,
        category_name=a.category.category_name,
        created_at=a.created_at,
    )
