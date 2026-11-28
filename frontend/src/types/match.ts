export interface MatchRequest {
  user_skills: string[];
  job_skills: string[];
}

export interface MatchResponse {
  matched_skills: string[];
  missing_skills: string[];
  additional_skills: string[];
  match_percentage: number | null;
  total_job_skills: number;
  matched_count: number;
  insufficient_information: boolean;
}

export interface HealthResponse {
  status: string;
  version: string;
}

export interface SkillTag {
  name: string;
  type: 'matched' | 'missing' | 'additional';
}