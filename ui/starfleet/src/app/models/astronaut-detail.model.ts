 import { Person } from './person.model';
 
 export interface AstronautDetail {
  id: number;
  personId: number;
  currentRank: string;
  currentDutyTitle: string;
  careerStartDate: string;
  careerEndDate: string | null; 
  person?: Person; 
}