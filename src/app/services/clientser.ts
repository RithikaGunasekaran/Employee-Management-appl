import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Client } from '../model/class/Client';
import { APIResponseModel } from '../model/interface/role';
import { Constant } from '../constant/Constant';

@Injectable({
  providedIn: 'root'
})

export class Clientser {
  constructor(private http: HttpClient){ }

  getAllClients ():Observable<APIResponseModel>{
    return this.http.get<APIResponseModel>
    ("/api/ClientStrive/"+Constant.API_METHOD.GET_ALL_CLIENT) // can use this constant instead of url

  }

  addUpdate (obj:Client):Observable<APIResponseModel>{
    return this.http.post<APIResponseModel>
    ("/api/ClientStrive/AddUpdateClient", obj)

  }

  deleteClientById (id:number):Observable<APIResponseModel>{
    return this.http.delete<APIResponseModel>
    ("/api/ClientStrive/DeleteClientByClientId?clientId="+id)

  }

  //clientproject
  getAllEmployee ():Observable<APIResponseModel>{
    return this.http.get<APIResponseModel>
    ("/api/ClientStrive/GetAllEmployee")

  }

  addClientProjectUpdate (obj:Client):Observable<APIResponseModel>{
    return this.http.post<APIResponseModel>
    ("/api/ClientStrive/AddUpdateClientProject", obj)

  }
//client proj
  getAllClientProjects ():Observable<APIResponseModel>{
    return this.http.get<APIResponseModel>
    ("/api/ClientStrive/GetAllClientProjects")

  }

}
