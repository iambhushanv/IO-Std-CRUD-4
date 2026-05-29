import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../models/std';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {
  @Input() getStdsInfo !: Array<Istd>
  @Output() emitEditStd : EventEmitter<Istd> = new EventEmitter<Istd>()
  @Output() emitid : EventEmitter<string> = new EventEmitter<string>()

  constructor(
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackByFun(index: number, std: Istd){
    return std.stdId
  }

  onEdit(obj: Istd){
    this.emitEditStd.emit(obj)
  }

  onRemove(id: string){
   
    let config = new MatDialogConfig()
    config.width = '350px'
    config.disableClose = true
    config.data = `Are you sure, you want to remove the student with id ${id} ?`
    let matR = this._matDialog.open(GetConfirmComponent, config)
    matR.afterClosed().subscribe(confirm => {
      if(confirm){
        this.emitid.emit(id)
      }
    })
  }

}
