import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Clientser } from '../../services/clientser';
import { APIResponseModel, Employee, ClientProj } from '../../model/interface/role';
import { Client } from '../../model/class/Client';
import { DatePipe } from '@angular/common';
import { Alert } from '../reusableComponent/alert/alert';

@Component({
  selector: 'app-client-project',
  imports: [ReactiveFormsModule, DatePipe,Alert],
  templateUrl: './client-project.html',
  styleUrl: './client-project.css',
})
export class ClientProject implements OnInit {
  //reactive forms
  projectForm: FormGroup = new FormGroup({
    clientProjectId: new FormControl(0), //primary key
    projectName: new FormControl("",[Validators.required,Validators.minLength(5)]),
    startDate: new FormControl(""),
    expectedEndDate: new FormControl(""),
    leadByEmpId: new FormControl(""), //foreign key
    completedDate: new FormControl(""),
    contactPerson: new FormControl(""),
    contactPersonContactNo: new FormControl(""),
    totalEmpWorking: new FormControl(""), //""in yt
    projectCost: new FormControl(""),
    projectDetails: new FormControl(""),
    contactPersonEmailId: new FormControl(""),
    clientId: new FormControl(""), //foreign key
  });

  clientSrv = inject(Clientser)
  employeeList: Employee[] = []
  clientList: Client[] = []
  ngOnInit(): void {
      this.getAllEmployee()
      this.getAllClient()
      this.getAllClientProjects()
  }

  getAllEmployee(){
    this.clientSrv.getAllEmployee().subscribe((res:APIResponseModel)=>{
      this.employeeList=res.data
    })
  }
  getAllClient(){
    this.clientSrv.getAllClients().subscribe((res:APIResponseModel)=>{
      this.clientList = res.data
    })
  }

  onSaveProject(){
      //console.log("✅ Button clicked");
    const formValue = this.projectForm.value;
      //console.log("Form Data:", formValue);
    debugger;
    this.clientSrv.addClientProjectUpdate(formValue).subscribe((res:APIResponseModel)=>{
       // console.log("Response:", res);
      if(res.result){
        alert('Project created success')
      }
      else{
        alert(res.message)
      }
    })
  }

  projectList = signal<ClientProj[]>([])

  getAllClientProjects(){
  this.clientSrv.getAllClientProjects().subscribe((res:APIResponseModel)=>{
      this.projectList.set(res.data)
    })
}
//   clientSrv = inject(Clientser)
// employeeList: Employee[] =[]
//   getAllEmployee(){
//     this.clientSrv.getAllEmployee().subscribe((res:APIResponseModel)=>{
//       this.employeeList = res.data
//     })
//   }
}

// 1.getAllEmployee from clientservice
// 2. 2 functions in ts 
// getAllEmployee(){
//     this.clientSrv.getAllEmployee().subscribe((res:APIResponseModel)=>{
//       this.employeeList=res.data
//     })
//   }
//   getAllClient(){
//     this.clientSrv.getAllClients().subscribe((res:APIResponseModel)=>{
//       this.clientList = res.data
//     })

//     3.datatypes from model
//     4.html 