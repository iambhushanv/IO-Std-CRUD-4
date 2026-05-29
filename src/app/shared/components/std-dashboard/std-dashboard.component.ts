import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/std';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {

   stdArr: Array<Istd> = [
    {
      fname: 'Jhon',
      lname: 'Doe',
      email: 'jhon@gmail.com',
      contact: 1234567890,
      stdId: '123',
      isActive: true
    },
    {
      fname: 'Michael',
      lname: 'Johnson',
      email: 'michael@gmail.com',
      contact: 9876543210,
      stdId: '124',
      isActive: false
    },
    {
      fname: 'Emily',
      lname: 'Davis',
      email: 'emily@gmail.com',
      contact: 9123456780,
      stdId: '125',
      isActive: true
    },

  ]

  stdObj !: Istd
  constructor(
    private _snackBar : SnackBarService

  ) { }

  ngOnInit(): void {
  }

    getnewStd(std: Istd){
    this.stdArr.unshift(std)
    this._snackBar.openSnackBar(`The student with id ${std.stdId} is added successfully !!!`)
  }

  getobj(obj: Istd){
    this.stdObj = obj
  }

  getupdate(obj: Istd){
    let getIndex = this.stdArr.findIndex( s => s.stdId === obj.stdId)
    this.stdArr[getIndex] = obj
    this._snackBar.openSnackBar(`The student with id ${obj.stdId} is updated successfully !!!`)

  }

  getremoveId(id : string){
    let getIndex = this.stdArr.findIndex( s => s.stdId === id)
    this.stdArr.splice(getIndex, 1)
    this._snackBar.openSnackBar(`The student with id ${id} is removed successfully !!!`)


  }

}
