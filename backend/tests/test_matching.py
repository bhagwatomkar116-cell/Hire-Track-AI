import pytest
from app.services.matching import compute_match
from app.services.skill_taxonomy import SkillTaxonomy


class TestMatching:
    def test_exact_match(self):
        user_skills = {"Python", "JavaScript", "React"}
        job_skills = {"Python", "JavaScript", "React"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage == 100.0
        assert result.matched_count == 3
        assert set(result.matched_skills) == {"Python", "JavaScript", "React"}
        assert result.missing_skills == []
        assert result.additional_skills == []
        assert result.insufficient_information is False

    def test_partial_match(self):
        user_skills = {"Python", "JavaScript"}
        job_skills = {"Python", "JavaScript", "React", "TypeScript"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage == 50.0
        assert result.matched_count == 2
        assert set(result.matched_skills) == {"Python", "JavaScript"}
        assert set(result.missing_skills) == {"React", "TypeScript"}
        assert result.additional_skills == []
        assert result.insufficient_information is False

    def test_no_match(self):
        user_skills = {"Python", "Django"}
        job_skills = {"Java", "Spring", "AWS"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage == 0.0
        assert result.matched_count == 0
        assert result.matched_skills == []
        # Spring normalizes to Spring Boot via taxonomy
        assert set(result.missing_skills) == {"Java", "Spring Boot", "AWS"}
        assert set(result.additional_skills) == {"Python", "Django"}
        assert result.insufficient_information is False

    def test_case_insensitive(self):
        user_skills = {"python", "JAVASCRIPT", "React"}
        job_skills = {"Python", "javascript", "react"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage == 100.0

    def test_alias_resolution(self):
        user_skills = {"py", "js", "ts"}
        job_skills = {"Python", "JavaScript", "TypeScript"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage == 100.0

    def test_mixed_aliases_and_canonical(self):
        user_skills = {"Python", "js", "TypeScript"}
        job_skills = {"py", "JavaScript", "ts"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage == 100.0

    def test_unrecognized_skills_filtered(self):
        user_skills = {"Python", "UnknownSkill123", "JavaScript"}
        job_skills = {"Python", "JavaScript", "AlsoUnknown"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage == 100.0
        assert result.total_job_skills == 2

    def test_empty_job_skills(self):
        user_skills = {"Python", "JavaScript"}
        job_skills = set()
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage is None
        assert result.total_job_skills == 0
        assert result.insufficient_information is True

    def test_job_skills_all_unrecognized(self):
        user_skills = {"Python", "JavaScript"}
        job_skills = {"UnknownSkill1", "UnknownSkill2"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage is None
        assert result.total_job_skills == 0
        assert result.insufficient_information is True
        assert result.missing_skills == []

    def test_whitespace_handling(self):
        user_skills = {" Python ", "JavaScript "}
        job_skills = {"Python", " JavaScript"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage == 100.0

    def test_additional_skills_reported(self):
        user_skills = {"Python", "JavaScript", "React", "Docker", "AWS"}
        job_skills = {"Python", "JavaScript", "React"}
        result = compute_match(user_skills, job_skills)
        assert result.match_percentage == 100.0
        assert set(result.additional_skills) == {"Docker", "AWS"}


class TestSkillTaxonomy:
    def test_normalize_canonical(self):
        taxonomy = SkillTaxonomy()
        assert taxonomy.normalize("Python") == "Python"
        assert taxonomy.normalize("JAVASCRIPT") == "JavaScript"

    def test_normalize_alias(self):
        taxonomy = SkillTaxonomy()
        assert taxonomy.normalize("py") == "Python"
        assert taxonomy.normalize("js") == "JavaScript"
        assert taxonomy.normalize("ts") == "TypeScript"

    def test_is_known(self):
        taxonomy = SkillTaxonomy()
        assert taxonomy.is_known("Python") is True
        assert taxonomy.is_known("py") is True
        assert taxonomy.is_known("UnknownSkillXYZ") is False

    def test_normalize_set(self):
        taxonomy = SkillTaxonomy()
        skills = {"python", "JS", "TypeScript", "unknown"}
        normalized = taxonomy.normalize_set(skills)
        assert "Python" in normalized
        assert "JavaScript" in normalized
        assert "TypeScript" in normalized
        assert "unknown" in normalized  # Unknown skills pass through unchanged