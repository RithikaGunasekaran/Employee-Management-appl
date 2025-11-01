import { Component } from '@angular/core';
import { Roles } from '../roles/roles';
import { Designation } from '../designation/designation';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-master',
  imports: [Roles,Designation,CommonModule],
  templateUrl: './master.html',
  styleUrl: './master.css'
})
export class Master {

  curr:string = 'Roles'
  change(val:string){
    this.curr = val
  }
}
