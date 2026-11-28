import { render, screen } from '@testing-library/react';
import { SkillsList } from './SkillsList';
import type { MatchResponse } from '../types/match';

const mockData: MatchResponse = {
  matched_skills: ['Python', 'JavaScript'],
  missing_skills: ['React', 'TypeScript'],
  additional_skills: ['Docker', 'AWS'],
  match_percentage: 50,
  total_job_skills: 4,
  matched_count: 2,
  insufficient_information: false,
};

const mockEmpty: MatchResponse = {
  matched_skills: [],
  missing_skills: [],
  additional_skills: [],
  match_percentage: 0,
  total_job_skills: 0,
  matched_count: 0,
  insufficient_information: false,
};

const mockInsufficient: MatchResponse = {
  matched_skills: [],
  missing_skills: [],
  additional_skills: [],
  match_percentage: null,
  total_job_skills: 0,
  matched_count: 0,
  insufficient_information: true,
};

describe('SkillsList', () => {
  test('renders all three skill sections', () => {
    render(<SkillsList data={mockData} />);
    expect(screen.getByText('Matched Skills (2)')).toBeInTheDocument();
    expect(screen.getByText('Missing Skills (2)')).toBeInTheDocument();
    expect(screen.getByText('Additional Skills (2)')).toBeInTheDocument();
  });

  test('renders skill tags for each section', () => {
    render(<SkillsList data={mockData} />);
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('JavaScript')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Docker')).toBeInTheDocument();
    expect(screen.getByText('AWS')).toBeInTheDocument();
  });

  test('renders empty state when no skills', () => {
    render(<SkillsList data={mockEmpty} />);
    expect(screen.getByText('No skills data available')).toBeInTheDocument();
  });

  test('renders null when data is null', () => {
    const { container } = render(<SkillsList data={null} />);
    expect(container.firstChild).toBeNull();
  });

  test('renders null for insufficient information', () => {
    const { container } = render(<SkillsList data={mockInsufficient} />);
    expect(container.firstChild).toBeNull();
  });

  test('only renders sections with skills', () => {
    const partialData: MatchResponse = {
      ...mockData,
      additional_skills: [],
    };
    render(<SkillsList data={partialData} />);
    expect(screen.getByText('Matched Skills (2)')).toBeInTheDocument();
    expect(screen.getByText('Missing Skills (2)')).toBeInTheDocument();
    expect(screen.queryByText('Additional Skills')).not.toBeInTheDocument();
  });
});