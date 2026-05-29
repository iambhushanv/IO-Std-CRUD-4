import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

import { Istd } from '../../models/std';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit, OnChanges {
  isInEditMode : boolean = false
  @ViewChild('stdForm') stdForm !: NgForm
  @Output() emitnewStd : EventEmitter<Istd> = new EventEmitter<Istd>() 
  @Output() emitupdateObj: EventEmitter<Istd> = new EventEmitter<Istd>() 
@Input() editObj !: Istd

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    let val = changes['editObj'].currentValue
    if(val){
      this.isInEditMode = true
      this.stdForm.form.patchValue(this.editObj)
    }
  }

  
    onAdd(){
    if(this.stdForm.valid){
      let newstd: Istd = { ...this.stdForm.value,
        isActive : this.stdForm.value.isActive=== 'true'? true : false,
        stdId : Date.now().toString()}
      console.log(newstd);
    this.emitnewStd.emit(newstd)
    this.stdForm.reset()
    } 
  }

  onUpdate(){
    if(this.stdForm.valid){
      let updatedStd : Istd = {...this.stdForm.value, stdId: this.editObj.stdId}
      this.emitupdateObj.emit(updatedStd)
    this.stdForm.reset()
    this.isInEditMode = false

    }
  }

}
