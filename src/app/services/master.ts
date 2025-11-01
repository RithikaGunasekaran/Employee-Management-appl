import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { APIResponseModel } from '../model/interface/role';

@Injectable({
  providedIn: 'root'
})
export class Master {
  

  constructor(private http: HttpClient){

  }

  getDestinations():Observable<APIResponseModel>{
    return this.http.get<APIResponseModel>
    ("/api/ClientStrive/GetAllDesignation");
    //("https://freeapi.miniprojectideas.com/api/ClientStrive/GetAllDesignation")
  }
}
