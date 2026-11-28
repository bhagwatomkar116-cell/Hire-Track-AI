import { useState } from 'react';
import { matchSkills } from '../api/client';
import { SkillCoverage } from './SkillCoverage';
import { SkillsList } from './SkillsList';
import type { MatchResponse, MatchRequest } from '../types/match';

const SAMPLE_RESUME = `John Doe
Software Engineer

SKILLS
- Python (3 years)
- JavaScript / TypeScript (2 years)
- React, Node.js, Express
- PostgreSQL, Redis
- Docker, Kubernetes
- AWS (EC2, S3, Lambda)
- Git, CI/CD (GitHub Actions)
- REST APIs, GraphQL
- Testing (pytest, Jest)

EXPERIENCE
- Built scalable web applications
- Designed database schemas
- Implemented authentication & authorization`;

const SAMPLE_JOB = `Senior Full Stack Engineer

REQUIREMENTS
- 5+ years Python
- 3+ years React & TypeScript
- PostgreSQL, Redis
- AWS (ECS, RDS, CloudFront)
- Kubernetes, Docker
- GraphQL, REST API design
- System design & architecture
- Mentoring junior engineers

NICE TO HAVE
- Go, Rust
- Terraform
- Machine Learning basics`;

export function MatchingPage() {
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME);
  const [jobText, setJobText] = useState(SAMPLE_JOB);
  const [result, setResult] = useState<MatchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function extractSkills(text: string): string[] {
    const lines = text.split('\n');
    const skills: string[] = [];
    let inSkillsSection = false;

    for (const line of lines) {
      const trimmed = line.trim();
      if (/^(SKILLS|REQUIREMENTS|NICE TO HAVE|TECH STACK)/i.test(trimmed)) {
        inSkillsSection = true;
        continue;
      }
      if (inSkillsSection && /^[A-Z][A-Z\s]+$/.test(trimmed) && trimmed.length > 2) {
        inSkillsSection = false;
        continue;
      }
      if (inSkillsSection) {
        const items = trimmed.replace(/^[-•]\s*/, '').split(/[,;]/);
        for (const item of items) {
          const clean = item.trim();
          if (clean && clean.length > 1) {
            skills.push(clean);
          }
        }
      }
    }

    return [...new Set(skills)];
  }

  async function handleAnalyze() {
    setLoading(true);
    setError(null);

    try {
      const userSkills = extractSkills(resumeText);
      const jobSkills = extractSkills(jobText);

      const request: MatchRequest = { user_skills: userSkills, job_skills: jobSkills };
      const response = await matchSkills(request);
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setLoading(false);
    }
  }

  function handleSampleData() {
    setResumeText(SAMPLE_RESUME);
    setJobText(SAMPLE_JOB);
    setResult(null);
    setError(null);
  }

  return (
    <div className="matching-page">
      <header className="page-header">
        <h1>HireTrack AI</h1>
        <p className="subtitle">Deterministic Skill Matching</p>
      </header>

      <div className="input-section">
        <div className="input-pane">
          <label htmlFor="resume">Your Resume / Skills</label>
          <textarea
            id="resume"
            value={resumeText}
            onChange={e => setResumeText(e.target.value)}
            placeholder="Paste your resume or list your skills..."
            rows={15}
          />
        </div>

        <div className="input-pane">
          <label htmlFor="job">Job Description / Requirements</label>
          <textarea
            id="job"
            value={jobText}
            onChange={e => setJobText(e.target.value)}
            placeholder="Paste job description or required skills..."
            rows={15}
          />
        </div>
      </div>

      <div className="actions">
        <button
          className="btn-primary"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? 'Analyzing...' : 'Analyze Match'}
        </button>
        <button className="btn-secondary" onClick={handleSampleData}>
          Load Sample Data
        </button>
      </div>

      {error && (
        <div className="error-banner" role="alert">
          {error}
        </div>
      )}

      <div className="results-section">
        <SkillCoverage data={result} />
        <SkillsList data={result} />

        {!result && !loading && !error && (
          <div className="empty-state">
            <p>Enter your resume and a job description, then click <strong>Analyze Match</strong>.</p>
            <p>Or click <strong>Load Sample Data</strong> to see a demo.</p>
          </div>
        )}
      </div>
    </div>
  );
}