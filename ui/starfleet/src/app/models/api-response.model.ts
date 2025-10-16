import { Person } from './person.model';
import { AstronautDuty } from './astronaut-duty.model';
import { AstronautDetail } from './astronaut-detail.model';
export interface BaseResponse {
  success: boolean;
  message: string;
  responseCode: number;
}

export interface GetPeopleResponse extends BaseResponse {
  data: Person[];
}

export interface GetPersonResponse extends BaseResponse {
  data: Person;
}

export interface CreatePersonResponse extends BaseResponse {
  data: Person;
}

export interface GetAstronautDutiesResponse extends BaseResponse {
  data: AstronautDuty[];
}

export interface CreateAstronautDutyResponse extends BaseResponse {
  data: AstronautDuty;
}

export interface GetAstronautDetailResponse extends BaseResponse {
  data: AstronautDetail;
}