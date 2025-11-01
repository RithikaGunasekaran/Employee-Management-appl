import { Component, inject, OnInit } from '@angular/core';
import { Master } from '../../services/master';
import { APIResponseModel, IDesignation } from '../../model/interface/role';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-designation',
  imports: [CommonModule,FormsModule],
  templateUrl: './designation.html',
  styleUrl: './designation.css'
})

export class Designation implements OnInit {

  designationList: IDesignation[] = [];
  isLoader: boolean = true;
  masterService = inject(Master);

  ngOnInit(): void {
      this.masterService.getDestinations()
      .subscribe((result:APIResponseModel)=>{
        this.designationList = result.data
        this.isLoader=false
      },
      error=> {
        alert("API error");
        this.isLoader=false
      }
    )
  }


//   isLoader:boolean = true;
//   desilist: IDesignation[] = []
//   http = inject(HttpClient)

// ngOnInit(): void {
//     this.getdesi()
// }

// getdesi(){
//   this.http.get<APIResponseModel>("/api/ClientStrive/GetAllRoles")
// .subscribe((res:APIResponseModel)=>{

//   this.desilist = res.data;
//   this.isLoader = false;
// })
// }
}
