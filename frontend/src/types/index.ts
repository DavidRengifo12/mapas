// ============================================================
// SIGEVA Type Definitions
// ============================================================

export type UserRole = 'aprendiz' | 'funcionario';

export type ElectionShift = 'Diurna' | 'Nocturna';

export type ElectionStatus = 'active' | 'upcoming' | 'finished';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Election {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  shift: ElectionShift;
  status: ElectionStatus;
  center?: string;
}

export interface Candidate {
  id: string;
  name: string;
  photo: string;
  program: string;
  description: string;
  electionId: string;
}

export interface Apprentice {
  id: string;
  name: string;
  document: string;
  email: string;
  program: string;
  shift: ElectionShift;
}

export interface CandidateResult {
  candidateId: string;
  candidateName: string;
  votes: number;
  percentage: number;
}

export interface ElectionResults {
  electionId: string;
  electionName: string;
  totalEnabled: number;
  totalVotes: number;
  participation: number;
  center: string;
  shift: ElectionShift;
  startDate: string;
  endDate: string;
  candidateResults: CandidateResult[];
}

export interface NavItem {
  path: string;
  label: string;
  icon: string;
}
