import { MatchResponse } from '../types/match';

interface SkillCoverageProps {
  data: MatchResponse | null;
}

export function SkillCoverage({ data }: SkillCoverageProps) {
  if (!data) return null;

  if (data.insufficient_information) {
    return (
      <div className="skill-coverage">
        <div className="coverage-ring">
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle
              className="ring-bg"
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            <text x="60" y="68" textAnchor="middle" className="ring-text" fill="#6b7280">
              —
            </text>
          </svg>
        </div>
        <p className="coverage-label">Insufficient Information</p>
        <p className="coverage-detail">No recognized job requirements</p>
      </div>
    );
  }

  const percentage = data.match_percentage ?? 0;
  const color = percentage >= 70 ? '#22c55e' : percentage >= 40 ? '#f59e0b' : '#ef4444';

  return (
    <div className="skill-coverage">
      <div className="coverage-ring" style={{ '--coverage-color': color } as React.CSSProperties}>
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle
            className="ring-bg"
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            className="ring-progress"
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="var(--coverage-color)"
            strokeWidth="8"
            strokeDasharray={339.3}
            strokeDashoffset={339.3 * (1 - percentage / 100)}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
          />
          <text x="60" y="68" textAnchor="middle" className="ring-text" fill="var(--coverage-color)">
            {percentage.toFixed(0)}%
          </text>
        </svg>
      </div>
      <p className="coverage-label">Skill Coverage</p>
      <p className="coverage-detail">
        {data.matched_count} of {data.total_job_skills} requirements matched
      </p>
    </div>
  );
}