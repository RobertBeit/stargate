import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
 import { BASE_URL } from '../../assets/constants';
import { AstronautDuty, CreateAstronautDutyRequest } from '../models';

export interface BaseResponse {
  success: boolean;
  message: string;
  responseCode: number;
}

export interface GetAstronautDutiesResponse extends BaseResponse {
  astronautDuties: AstronautDuty[];
}

export interface CreateAstronautDutyResponse extends BaseResponse {
  astronautDuty: AstronautDuty;
}

@Injectable({
  providedIn: 'root'
})
export class AstronautDutyService {
  private apiUrl = `${BASE_URL}/AstronautDuty`;

  constructor(private http: HttpClient) { }

  
  getAstronautDutiesByName(name: string): Observable<GetAstronautDutiesResponse> {
    return this.http.get<GetAstronautDutiesResponse>(`${this.apiUrl}/${encodeURIComponent(name)}`);
  }

  
  createAstronautDuty(duty: CreateAstronautDutyRequest): Observable<CreateAstronautDutyResponse> {
    return this.http.post<CreateAstronautDutyResponse>(this.apiUrl, duty);
  }
}