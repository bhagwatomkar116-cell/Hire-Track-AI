from typing import List, Optional
from pydantic import BaseModel, Field


class MatchRequest(BaseModel):
    user_skills: List[str] = Field(..., description="List of user's skills")
    job_skills: List[str] = Field(..., description="List of required skills for the job")


class MatchResponse(BaseModel):
    matched_skills: List[str] = Field(..., description="Skills the user has that match the job")
    missing_skills: List[str] = Field(..., description="Skills required by the job that the user is missing")
    additional_skills: List[str] = Field(..., description="Skills the user has that are not required by the job")
    match_percentage: Optional[float] = Field(None, description="Match percentage (0-100), null if insufficient information")
    total_job_skills: int = Field(..., description="Total recognized skills required by the job")
    matched_count: int = Field(..., description="Number of matched skills")
    insufficient_information: bool = Field(False, description="True when no job requirements recognized")


class HealthResponse(BaseModel):
    status: str = "ok"
    version: str = "1.0.0"