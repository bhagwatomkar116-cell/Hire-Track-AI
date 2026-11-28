from fastapi import APIRouter, HTTPException

from app.schemas.match import MatchRequest, MatchResponse, HealthResponse
from app.services.matching import compute_match

router = APIRouter(prefix="/api/v1", tags=["matching"])


@router.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse()


@router.post("/match", response_model=MatchResponse)
async def match_skills(request: MatchRequest):
    try:
        user_skills = set(request.user_skills)
        job_skills = set(request.job_skills)
        result = compute_match(user_skills, job_skills)
        return MatchResponse(
            matched_skills=result.matched_skills,
            missing_skills=result.missing_skills,
            additional_skills=result.additional_skills,
            match_percentage=result.match_percentage,
            total_job_skills=result.total_job_skills,
            matched_count=result.matched_count,
            insufficient_information=result.insufficient_information
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))