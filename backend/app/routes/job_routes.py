from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.job_schema import JobDetail, JobListResponse, LookupItem
from app.services import job_service

router = APIRouter(tags=["jobs"])


@router.get("/jobs", response_model=JobListResponse)
def list_jobs(
    db: Session = Depends(get_db),
    search: str | None = Query(None),
    industry_id: int | None = Query(None),
    employment_type_id: int | None = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=50),
) -> JobListResponse:
    return job_service.list_jobs(db, search, industry_id, employment_type_id, page, page_size)


@router.get("/jobs/{job_id}", response_model=JobDetail)
def get_job(job_id: int, db: Session = Depends(get_db)) -> JobDetail:
    job = job_service.get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@router.get("/meta/industries", response_model=list[LookupItem])
def industries(db: Session = Depends(get_db)) -> list[LookupItem]:
    return job_service.list_industries(db)


@router.get("/meta/employment-types", response_model=list[LookupItem])
def employment_types(db: Session = Depends(get_db)) -> list[LookupItem]:
    return job_service.list_employment_types(db)
