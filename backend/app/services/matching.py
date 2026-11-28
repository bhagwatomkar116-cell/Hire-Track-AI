from typing import Set, List, Optional
from dataclasses import dataclass

from app.services.skill_taxonomy import get_taxonomy


@dataclass
class MatchResult:
    matched_skills: List[str]
    missing_skills: List[str]
    additional_skills: List[str]
    match_percentage: Optional[float]
    total_job_skills: int
    matched_count: int
    insufficient_information: bool = False


def compute_match(user_skills: Set[str], job_skills: Set[str]) -> MatchResult:
    """
    Deterministic skill matching.

    Match percentage = matched recognized job skills / total recognized job skills

    - Case-insensitive
    - Uses taxonomy for normalization and alias resolution
    - Safe token boundaries (exact match after normalization)
    - Returns null + insufficient_information when no job requirements recognized
    - Returns 0% when known requirements exist but no matches
    """
    taxonomy = get_taxonomy()

    # Normalize both sets using taxonomy
    user_normalized = taxonomy.normalize_set(user_skills)
    job_normalized = taxonomy.normalize_set(job_skills)

    # Filter to only recognized skills in taxonomy
    recognized_job_skills = {s for s in job_normalized if s.lower() in taxonomy.canonical_skills}
    recognized_user_skills = {s for s in user_normalized if s.lower() in taxonomy.canonical_skills}

    if not recognized_job_skills:
        return MatchResult(
            matched_skills=[],
            missing_skills=[],
            additional_skills=sorted(recognized_user_skills),
            match_percentage=None,
            total_job_skills=0,
            matched_count=0,
            insufficient_information=True
        )

    matched = recognized_user_skills & recognized_job_skills
    missing = recognized_job_skills - recognized_user_skills
    additional = recognized_user_skills - recognized_job_skills

    match_percentage = (len(matched) / len(recognized_job_skills)) * 100

    return MatchResult(
        matched_skills=sorted(matched),
        missing_skills=sorted(missing),
        additional_skills=sorted(additional),
        match_percentage=round(match_percentage, 2),
        total_job_skills=len(recognized_job_skills),
        matched_count=len(matched),
        insufficient_information=False
    )