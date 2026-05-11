from datetime import date, datetime

from sqlalchemy import Date, DateTime, ForeignKey, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class AnnouncementCategory(Base):
    __tablename__ = "announcement_categories"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    category_name: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)

    announcements: Mapped[list["Announcement"]] = relationship(
        "Announcement", back_populates="category"
    )


class Announcement(Base):
    __tablename__ = "announcements"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    category_id: Mapped[int] = mapped_column(ForeignKey("announcement_categories.id"), nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    date_published: Mapped[date] = mapped_column(Date, nullable=False)
    event_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    location: Mapped[str | None] = mapped_column(String(255), nullable=True)
    caption: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())

    category: Mapped["AnnouncementCategory"] = relationship(
        "AnnouncementCategory", back_populates="announcements"
    )
