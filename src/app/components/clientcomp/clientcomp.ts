import { Component, inject, OnInit } from '@angular/core';
import { Client } from '../../model/class/Client';
import { FormsModule, } from '@angular/forms';
import { Clientser } from '../../services/clientser';
import { APIResponseModel } from '../../model/interface/role';
import { UpperCasePipe } from '@angular/common';
import { Alert } from '../reusableComponent/alert/alert';
import { MyButton } from '../reusableComponent/my-button/my-button';

@Component({
  selector: 'app-clientcomp',
  imports: [FormsModule,UpperCasePipe,Alert,MyButton],
  templateUrl: './clientcomp.html',
  styleUrl: './clientcomp.css'
})
export class Clientcomp implements OnInit {

//template forms
  clientObj: Client = new Client();
  clientList: Client[] = [];

  clientService = inject(Clientser)
  ngOnInit(): void {
      this.loadClient()
  }

  loadClient(){
      this.clientService.getAllClients().subscribe((res:APIResponseModel)=>{
        this.clientList = res.data;
      })
  }
  onSaveClient(){

      debugger
      this.clientService.addUpdate(this.clientObj).subscribe((res:APIResponseModel)=>{
        if(res.result){
          alert("Client created success");
          this.loadClient()
          this.clientObj = new Client()

        }
        else{
          alert(res.message)
        }
      })
  }

  onEdit(data:Client){
    this.clientObj=data
  }

  onDelete(id:number){

    const isDelete = confirm("Are you sure to delete");
    if(isDelete){
this.clientService.deleteClientById(id).subscribe((res:APIResponseModel)=>{
        if(res.result){
          alert("Client deleted success");
          this.loadClient()
        }
        else{
          alert(res.message)
        }
      })
    }


    
  }
}

//signal
//name=signal("hello") int ts
//{{name()}} in html
//.set to change

//pipes json n async