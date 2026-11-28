import { MatchResponse } from '../types/match';

interface SkillsListProps {
  data: MatchResponse | null;
}

export function SkillsList({ data }: SkillsListProps) {
  if (!data) return null;
  if (data.insufficient_information) return null;

  const sections = [
    { title: 'Matched Skills', skills: data.matched_skills, color: '#22c55e', icon: '✓' },
    { title: 'Missing Skills', skills: data.missing_skills, color: '#ef4444', icon: '✗' },
    { title: 'Additional Skills', skills: data.additional_skills, color: '#3b82f6', icon: '+' },
  ].filter(s => s.skills.length > 0);

  if (sections.length === 0) {
    return (
      <div className="skills-empty">
        <p>No skills data available</p>
      </div>
    );
  }

  return (
    <div className="skills-list">
      {sections.map(({ title, skills, color, icon }) => (
        <div key={title} className="skill-section">
          <h3 className="skill-section-title" style={{ borderColor: color }}>
            <span className="skill-icon" style={{ backgroundColor: color }}>{icon}</span>
            {title} ({skills.length})
          </h3>
          <ul className="skill-tags">
            {skills.map(skill => (
              <li key={skill} className="skill-tag" style={{ borderColor: color }}>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}