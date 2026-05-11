from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Industry(Base):
    __tablename__ = "industries"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    industry_name: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)

    jobs: Mapped[list["Job"]] = relationship("Job", back_populates="industry")


class EmploymentType(Base):
    __tablename__ = "employment_types"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    employment_type: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)

    jobs: Mapped[list["Job"]] = relationship("Job", back_populates="employment_type")


class Job(Base):
    __tablename__ = "jobs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    job_title: Mapped[str] = mapped_column(String(255), nullable=False)
    employer_name: Mapped[str] = mapped_column(String(255), nullable=False)
    salary_range: Mapped[str | None] = mapped_column(String(100), nullable=True)
    vacancies: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    location: Mapped[str] = mapped_column(String(255), nullable=False)
    industry_id: Mapped[int] = mapped_column(ForeignKey("industries.id"), nullable=False)
    employment_type_id: Mapped[int] = mapped_column(ForeignKey("employment_types.id"), nullable=False)
    job_description: Mapped[str] = mapped_column(Text, nullable=False)
    qualifications: Mapped[str] = mapped_column(Text, nullable=False)
    requirements: Mapped[str] = mapped_column(Text, nullable=False)
    application_instructions: Mapped[str] = mapped_column(Text, nullable=False)
    contact_email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    contact_phone: Mapped[str | None] = mapped_column(String(100), nullable=True)
    contact_location: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())

    industry: Mapped["Industry"] = relationship("Industry", back_populates="jobs")
    employment_type: Mapped["EmploymentType"] = relationship("EmploymentType", back_populates="jobs")
