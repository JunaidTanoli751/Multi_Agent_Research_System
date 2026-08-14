"""
FastAPI backend for the research pipeline (agent.py + pipeline.py).

Run with:
    uvicorn main:app --reload

Endpoints:
    POST /research            -> start a research job in the background, returns job_id
    GET  /research/{job_id}   -> poll job status / partial or final result
    GET  /research            -> list all jobs (id + status only)
    POST /research/sync       -> run pipeline synchronously and return the full result
                                  (blocks the request; fine for testing, not for prod)
"""

import uuid
from datetime import datetime
from enum import Enum
from typing import Dict, Optional

from fastapi import BackgroundTasks, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# Your existing pipeline function
from pipeline import run_research_pipeline

app = FastAPI(title="Research Pipeline API", version="1.0.0")

# Allow a frontend (React/Next/etc.) running on a different origin to call this API.
# Tighten allow_origins in production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# In-memory job store.
# NOTE: this resets on server restart and won't work across multiple worker
# processes. For real deployments, swap this dict for Redis / a database.
# ---------------------------------------------------------------------------

class JobStatus(str, Enum):
    PENDING = "pending"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"


class Job(BaseModel):
    job_id: str
    topic: str
    status: JobStatus
    created_at: datetime
    updated_at: datetime
    result: Optional[dict] = None
    error: Optional[str] = None


JOBS: Dict[str, Job] = {}


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------

class ResearchRequest(BaseModel):
    topic: str = Field(..., min_length=3, description="Research topic to investigate")


class JobStartResponse(BaseModel):
    job_id: str
    status: JobStatus


# ---------------------------------------------------------------------------
# Background worker
# ---------------------------------------------------------------------------

def _run_job(job_id: str, topic: str) -> None:
    job = JOBS[job_id]
    job.status = JobStatus.RUNNING
    job.updated_at = datetime.utcnow()
    try:
        state = run_research_pipeline(topic)
        job.result = {
            "search_result": state.get("search_result"),
            "scraped_content": state.get("scraped_content"),
            "report": state.get("report"),
            "feedback": state.get("feedback"),
        }
        job.status = JobStatus.COMPLETED
    except Exception as e:
        job.status = JobStatus.FAILED
        job.error = str(e)
    finally:
        job.updated_at = datetime.utcnow()


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.post("/research", response_model=JobStartResponse)
def start_research(req: ResearchRequest, background_tasks: BackgroundTasks):
    """Kick off the pipeline in the background and return a job_id to poll."""
    job_id = str(uuid.uuid4())
    now = datetime.utcnow()
    JOBS[job_id] = Job(
        job_id=job_id,
        topic=req.topic,
        status=JobStatus.PENDING,
        created_at=now,
        updated_at=now,
    )
    background_tasks.add_task(_run_job, job_id, req.topic)
    return JobStartResponse(job_id=job_id, status=JobStatus.PENDING)


@app.get("/research/{job_id}", response_model=Job)
def get_research(job_id: str):
    job = JOBS.get(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@app.get("/research")
def list_research():
    return [
        {"job_id": j.job_id, "topic": j.topic, "status": j.status}
        for j in JOBS.values()
    ]


@app.post("/research/sync")
def research_sync(req: ResearchRequest):
    """
    Runs the pipeline synchronously and blocks until done.
    Handy for quick local testing with docs (/docs) — avoid for production
    since it holds the request open for as long as the pipeline takes.
    """
    try:
        state = run_research_pipeline(req.topic)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    return {
        "search_result": state.get("search_result"),
        "scraped_content": state.get("scraped_content"),
        "report": state.get("report"),
        "feedback": state.get("feedback"),
    }


@app.get("/health")
def health():
    return {"status": "ok"}