export interface CreateAstronautDutyRequest {
  Name: string;
  Rank: string;
  DutyTitle: string;
  DutyStartDate: string; 
  DutyEndDate: string | null; 
}