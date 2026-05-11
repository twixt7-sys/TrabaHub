from datetime import date, datetime

from pydantic import BaseModel, ConfigDict


class JobListItem(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    job_title: str
    employer_name: str
    salary_range: str | None
    vacancies: int
    location: str
    employment_type: str
    industry: str
    created_at: datetime | None = None


class JobDetail(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    job_title: str
    employer_name: str
    salary_range: str | None
    vacancies: int
    location: str
    employment_type: str
    industry: str
    job_description: str
    qualifications: str
    requirements: str
    application_instructions: str
    contact_email: str | None
    contact_phone: str | None
    contact_location: str | None
    created_at: datetime | None = None


class JobListResponse(BaseModel):
    items: list[JobListItem]
    total: int
    page: int
    page_size: int
    total_pages: int


class LookupItem(BaseModel):
    id: int
    name: str
