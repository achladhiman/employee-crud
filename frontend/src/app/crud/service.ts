import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Service {
  private http=inject(HttpClient);

  cities=["New York","Los Angeles","Chicago","Houston","Phoenix"];
  states=["California","Texas","Florida","New York","Illinois"];
  countries=["United States","Canada","United Kingdom","Australia","Germany"];

  addStudent(data:any){
    return this.http.post("http://localhost:3000/students",data);
  }
  
}
