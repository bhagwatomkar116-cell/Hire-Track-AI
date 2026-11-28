import { render, screen } from '@testing-library/react';
import { SkillCoverage } from './SkillCoverage';
import type { MatchResponse } from '../types/match';

const mockData: MatchResponse = {
  matched_skills: ['Python', 'JavaScript'],
  missing_skills: ['React'],
  additional_skills: ['Docker'],
  match_percentage: 66.67,
  total_job_skills: 3,
  matched_count: 2,
  insufficient_information: false,
};

const mockInsufficient: MatchResponse = {
  matched_skills: [],
  missing_skills: [],
  additional_skills: ['Python'],
  match_percentage: null,
  total_job_skills: 0,
  matched_count: 0,
  insufficient_information: true,
};

describe('SkillCoverage', () => {
  test('renders coverage ring with percentage', () => {
    render(<SkillCoverage data={mockData} />);
    expect(screen.getByText('Skill Coverage')).toBeInTheDocument();
    expect(screen.getByText('67%')).toBeInTheDocument();
    expect(screen.getByText('2 of 3 requirements matched')).toBeInTheDocument();
  });

  test('renders insufficient information state', () => {
    render(<SkillCoverage data={mockInsufficient} />);
    expect(screen.getByText('Insufficient Information')).toBeInTheDocument();
    expect(screen.getByText('No recognized job requirements')).toBeInTheDocument();
  });

  test('renders null when data is null', () => {
    const { container } = render(<SkillCoverage data={null} />);
    expect(container.firstChild).toBeNull();
  });

  test('renders correct percentage for high match', () => {
    const highMatch = { ...mockData, match_percentage: 85 };
    render(<SkillCoverage data={highMatch} />);
    expect(screen.getByText('85%')).toBeInTheDocument();
  });

  test('renders correct percentage for medium match', () => {
    const mediumMatch = { ...mockData, match_percentage: 50 };
    render(<SkillCoverage data={mediumMatch} />);
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  test('renders correct percentage for low match', () => {
    const lowMatch = { ...mockData, match_percentage: 20 };
    render(<SkillCoverage data={lowMatch} />);
    expect(screen.getByText('20%')).toBeInTheDocument();
  });
});