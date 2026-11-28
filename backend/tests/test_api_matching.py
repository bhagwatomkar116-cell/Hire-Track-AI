import pytest
from httpx import AsyncClient


class TestMatchingAPI:
    @pytest.mark.asyncio
    async def test_health_check(self, async_client: AsyncClient):
        response = await async_client.get("/api/v1/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "ok"
        assert data["version"] == "1.0.0"

    @pytest.mark.asyncio
    async def test_match_exact(self, async_client: AsyncClient):
        payload = {
            "user_skills": ["Python", "JavaScript", "React"],
            "job_skills": ["Python", "JavaScript", "React"]
        }
        response = await async_client.post("/api/v1/match", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["match_percentage"] == 100.0
        assert data["matched_count"] == 3
        assert set(data["matched_skills"]) == {"Python", "JavaScript", "React"}
        assert data["missing_skills"] == []
        assert data["additional_skills"] == []
        assert data["insufficient_information"] is False

    @pytest.mark.asyncio
    async def test_match_partial(self, async_client: AsyncClient):
        payload = {
            "user_skills": ["Python", "JavaScript"],
            "job_skills": ["Python", "JavaScript", "React", "TypeScript"]
        }
        response = await async_client.post("/api/v1/match", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["match_percentage"] == 50.0
        assert data["matched_count"] == 2
        assert set(data["matched_skills"]) == {"Python", "JavaScript"}
        assert set(data["missing_skills"]) == {"React", "TypeScript"}
        assert data["insufficient_information"] is False

    @pytest.mark.asyncio
    async def test_match_case_insensitive(self, async_client: AsyncClient):
        payload = {
            "user_skills": ["python", "JAVASCRIPT", "react"],
            "job_skills": ["Python", "javascript", "React"]
        }
        response = await async_client.post("/api/v1/match", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["match_percentage"] == 100.0

    @pytest.mark.asyncio
    async def test_match_alias_resolution(self, async_client: AsyncClient):
        payload = {
            "user_skills": ["py", "js", "ts"],
            "job_skills": ["Python", "JavaScript", "TypeScript"]
        }
        response = await async_client.post("/api/v1/match", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["match_percentage"] == 100.0

    @pytest.mark.asyncio
    async def test_match_empty_job_skills(self, async_client: AsyncClient):
        payload = {
            "user_skills": ["Python", "JavaScript"],
            "job_skills": []
        }
        response = await async_client.post("/api/v1/match", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["match_percentage"] is None
        assert data["total_job_skills"] == 0
        assert data["insufficient_information"] is True

    @pytest.mark.asyncio
    async def test_match_job_skills_all_unrecognized(self, async_client: AsyncClient):
        payload = {
            "user_skills": ["Python", "JavaScript"],
            "job_skills": ["UnknownSkill1", "UnknownSkill2"]
        }
        response = await async_client.post("/api/v1/match", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["match_percentage"] is None
        assert data["total_job_skills"] == 0
        assert data["insufficient_information"] is True

    @pytest.mark.asyncio
    async def test_match_unrecognized_skills_filtered(self, async_client: AsyncClient):
        payload = {
            "user_skills": ["Python", "UnknownSkill123", "JavaScript"],
            "job_skills": ["Python", "JavaScript", "AlsoUnknown"]
        }
        response = await async_client.post("/api/v1/match", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["match_percentage"] == 100.0
        assert data["total_job_skills"] == 2

    @pytest.mark.asyncio
    async def test_match_additional_skills(self, async_client: AsyncClient):
        payload = {
            "user_skills": ["Python", "JavaScript", "React", "Docker", "AWS"],
            "job_skills": ["Python", "JavaScript", "React"]
        }
        response = await async_client.post("/api/v1/match", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["match_percentage"] == 100.0
        assert set(data["additional_skills"]) == {"Docker", "AWS"}

    @pytest.mark.asyncio
    async def test_match_whitespace_handling(self, async_client: AsyncClient):
        payload = {
            "user_skills": [" Python ", "JavaScript "],
            "job_skills": ["Python", " JavaScript"]
        }
        response = await async_client.post("/api/v1/match", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["match_percentage"] == 100.0