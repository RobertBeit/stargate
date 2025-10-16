import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_URL } from '../../assets/constants';

export interface Person {
  id: number;
  name: string;
}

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
export interface UpdatePersonResponse extends BaseResponse {
  data: Person;
}

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private apiUrl = `${BASE_URL}/Person`;

  constructor(private http: HttpClient) { }


  getPeople(): Observable<GetPeopleResponse> {
    return this.http.get<GetPeopleResponse>(this.apiUrl);
  }

 
  getPersonByName(name: string): Observable<GetPersonResponse> {
    return this.http.get<GetPersonResponse>(`${this.apiUrl}/${encodeURIComponent(name)}`);
  }

 
  createPerson(name: string): Observable<CreatePersonResponse> {
    return this.http.post<CreatePersonResponse>(
      this.apiUrl,
      JSON.stringify(name),
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }

  updatePerson(id: number, name: string): Observable<UpdatePersonResponse> {
  return this.http.put<UpdatePersonResponse>(
    `${this.apiUrl}/${id}`,
    JSON.stringify(name),
    {
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );
}
}