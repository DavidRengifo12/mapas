import type { Candidate } from '../types';
import { mockCandidates } from '../data/mockData';

const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

export async function getCandidates(electionId?: string): Promise<Candidate[]> {
  await delay();
  if (electionId) {
    return mockCandidates.filter(c => c.electionId === electionId);
  }
  return mockCandidates;
}

export async function addCandidate(data: Omit<Candidate, 'id'>): Promise<Candidate> {
  await delay(500);
  return { ...data, id: String(Date.now()) };
}

export async function deleteCandidate(id: string): Promise<boolean> {
  await delay(300);
  console.log(`Candidate ${id} deleted (mock)`);
  return true;
}
