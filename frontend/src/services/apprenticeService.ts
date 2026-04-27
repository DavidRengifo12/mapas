import type { Apprentice } from '../types';
import { mockApprentices } from '../data/mockData';

const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

export async function getApprentices(): Promise<Apprentice[]> {
  await delay();
  return mockApprentices;
}

export async function uploadApprentices(_file: File): Promise<Apprentice[]> {
  await delay(800);
  // Simulates parsing an Excel file and returning apprentice data
  return mockApprentices;
}
