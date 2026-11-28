import { vi, describe, it, expect, beforeEach } from 'vitest';
import { checkHealth, matchSkills } from './client';
import type { MatchRequest, MatchResponse, HealthResponse } from '../types/match';

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('API Client', () => {
  beforeEach(() => {
    mockFetch.mockReset();
  });

  describe('checkHealth', () => {
    it('returns health response on success', async () => {
      const mockResponse: HealthResponse = { status: 'ok', version: '1.0.0' };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await checkHealth();
      expect(result).toEqual(mockResponse);
      expect(mockFetch).toHaveBeenCalledWith('/api/v1/health');
    });

    it('throws on non-ok response', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ detail: 'Server error' }),
      });

      await expect(checkHealth()).rejects.toThrow('Server error');
    });
  });

  describe('matchSkills', () => {
    it('returns match response on success', async () => {
      const mockResponse: MatchResponse = {
        matched_skills: ['Python'],
        missing_skills: ['React'],
        additional_skills: [],
        match_percentage: 50,
        total_job_skills: 2,
        matched_count: 1,
        insufficient_information: false,
      };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const request: MatchRequest = {
        user_skills: ['Python'],
        job_skills: ['Python', 'React'],
      };
      const result = await matchSkills(request);
      expect(result).toEqual(mockResponse);
      expect(mockFetch).toHaveBeenCalledWith('/api/v1/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });
    });

    it('throws on non-ok response', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: async () => ({ detail: 'Invalid request' }),
      });

      const request: MatchRequest = {
        user_skills: ['Python'],
        job_skills: ['React'],
      };
      await expect(matchSkills(request)).rejects.toThrow('Invalid request');
    });
  });
});