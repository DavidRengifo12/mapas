import type { Election } from '../types';
import { mockElections, mockElectionResults } from '../data/mockData';

// Simulates async API calls with a small delay
const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

export async function getElections(): Promise<Election[]> {
  await delay();
  return mockElections;
}

export async function getElectionById(id: string): Promise<Election | undefined> {
  await delay();
  return mockElections.find(e => e.id === id);
}

export async function getElectionResults(electionId: string) {
  await delay();
  if (mockElectionResults.electionId === electionId) {
    return mockElectionResults;
  }
  return mockElectionResults; // fallback to demo data
}

export async function createElection(data: Omit<Election, 'id' | 'status'>): Promise<Election> {
  await delay(500);
  const newElection: Election = {
    ...data,
    id: String(Date.now()),
    status: 'upcoming',
  };
  return newElection;
}
