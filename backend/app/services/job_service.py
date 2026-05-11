import math
from collections.abc import Sequence

from sqlalchemy import and_, func, or_, select
from sqlalchemy.orm import Session, joinedload

from app.models import EmploymentType, Industry, Job
from app.schemas.job_schema import JobDetail, JobListItem, JobListResponse, LookupItem


def _job_filters(
    search: str | None, industry_id: int | None, employment_type_id: int | None
) -> list:
    conds: list = []
    if search and search.strip():
        term = f"%{search.strip()}%"
        conds.append(or_(Job.job_title.ilike(term), Job.employer_name.ilike(term)))
    if industry_id is not None:
        conds.append(Job.industry_id == industry_id)
    if employment_type_id is not None:
        conds.append(Job.employment_type_id == employment_type_id)
    return conds


def list_jobs(
    db: Session,
    search: str | None,
    industry_id: int | None,
    employment_type_id: int | None,
    page: int,
    page_size: int,
) -> JobListResponse:
    conds = _job_filters(search, industry_id, employment_type_id)
    count_stmt = select(func.count()).select_from(Job)
    if conds:
        count_stmt = count_stmt.where(and_(*conds))
    total = db.scalar(count_stmt) or 0

    page_size = max(1, min(page_size, 50))
    total_pages = max(1, math.ceil(total / page_size)) if total else 1
    page = max(1, min(page, total_pages))
    offset = (page - 1) * page_size

    q = select(Job).options(joinedload(Job.industry), joinedload(Job.employment_type))
    if conds:
        q = q.where(and_(*conds))
    q = q.order_by(Job.created_at.desc()).offset(offset).limit(page_size)
    rows: Sequence[Job] = db.scalars(q).unique().all()
    items = [
        JobListItem(
            id=j.id,
            job_title=j.job_title,
            employer_name=j.employer_name,
            salary_range=j.salary_range,
            vacancies=j.vacancies,
            location=j.location,
            employment_type=j.employment_type.employment_type,
            industry=j.industry.industry_name,
            created_at=j.created_at,
        )
        for j in rows
    ]
    return JobListResponse(
        items=items, total=total, page=page, page_size=page_size, total_pages=total_pages
    )


def get_job(db: Session, job_id: int) -> JobDetail | None:
    j = (
        db.query(Job)
        .options(joinedload(Job.industry), joinedload(Job.employment_type))
        .filter(Job.id == job_id)
        .first()
    )
    if not j:
        return None
    return JobDetail(
        id=j.id,
        job_title=j.job_title,
        employer_name=j.employer_name,
        salary_range=j.salary_range,
        vacancies=j.vacancies,
        location=j.location,
        employment_type=j.employment_type.employment_type,
        industry=j.industry.industry_name,
        job_description=j.job_description,
        qualifications=j.qualifications,
        requirements=j.requirements,
        application_instructions=j.application_instructions,
        contact_email=j.contact_email,
        contact_phone=j.contact_phone,
        contact_location=j.contact_location,
        created_at=j.created_at,
    )


def list_industries(db: Session) -> list[LookupItem]:
    rows = db.query(Industry).order_by(Industry.industry_name).all()
    return [LookupItem(id=r.id, name=r.industry_name) for r in rows]


def list_employment_types(db: Session) -> list[LookupItem]:
    rows = db.query(EmploymentType).order_by(EmploymentType.employment_type).all()
    return [LookupItem(id=r.id, name=r.employment_type) for r in rows]
