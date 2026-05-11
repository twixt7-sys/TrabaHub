from datetime import date, datetime

from pydantic import BaseModel, ConfigDict


class AnnouncementRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    date_published: date
    event_date: date | None
    location: str | None
    caption: str
    category_id: int
    category_name: str
    created_at: datetime | None = None


class AnnouncementListResponse(BaseModel):
    items: list[AnnouncementRead]
    total: int
