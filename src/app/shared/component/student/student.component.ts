import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istudent } from '../../modules/std.component';
import { SnackBarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {
isActive:boolean=true
  // isActive:this.boolean;
  // isAvailable !:boolean
  // Fname !:string
  // stdId !:string
  

isInEditMode:boolean=false;
@ViewChild('fnamestd')fnameRef !:ElementRef
@ViewChild('lnamestd')lnameRef !:ElementRef
@ViewChild('emailstd')emailRef !:ElementRef
@ViewChild('contactstd')contactRef !:ElementRef
@ViewChild('isActive')isActiveRef !:ElementRef




  constructor( 
      private _snackBar : SnackBarService

  ) { }

  ngOnInit(): void {

    // this.isAvailable= Math.random() >= .5 ? true : false
  }


stdArr:Array<Istudent>=[
  
  {
    fname:"Ganesh",
    lname:"Bhalke",
    email:"ganeshb@gmail.com",
    contact:3987667987,
    stdId:"1338",
    isActive:true
  },
   {
    fname:"vishnu",
    lname:"Bhalke",
    email:"vishnu@gmail.com",
    contact:98765678,
    stdId:"7868",
    isActive:false

  },
   {
    fname:"matten",
    lname:"Attar",
    email:"matten@gmail.com",
    contact:98767893,
    stdId:"9898",
    isActive:false

  },
  {
    fname:"kapil",
    lname:"sutar",
    email:"kapil@gmail.com",
    contact:987655678,
    stdId:"899756",
    isActive:true

  }
];
  editOBJ!: Istudent;
option: any;

onAddstd(){
  let fname=this.fnameRef.nativeElement.value;
  let lname=this.lnameRef.nativeElement.value;
  let email=this.emailRef.nativeElement.value;
  let contact=this.contactRef.nativeElement.value;
  // let isActiveVal = this.isActiveRef.nativeElement.value === 'true';

  if(fname && lname && email && contact){

    let newOBJ:Istudent={
      fname:fname,
      lname:lname,
      email:email,
      contact:+contact,
      isActive:true,
      stdId:Date.now().toString(),

    }

    this.stdArr.push(newOBJ);

    this.fnameRef.nativeElement.value='';
    this.lnameRef.nativeElement.value='';
    this.emailRef.nativeElement.value='';
    this.contactRef.nativeElement.value='';
    // this.isActiveRef.nativeElement.value='';
    
  }
//         aregument                                     2nd action button
  // this._snackBar.open(' The student is Added successfully !!!','close',{
  //   duration:3000, //timer
  //   horizontalPosition:'left', 
  //   verticalPosition:'top'
  // })
  this._snackBar.openSnackBar('The student is Added successfully!!')
}

onEdit(gn:Istudent){
this.isInEditMode=true;

this.editOBJ=gn;
this.fnameRef.nativeElement.value=gn.fname;
this.lnameRef.nativeElement.value=gn.lname;
this.emailRef.nativeElement.value=gn.email;
this.contactRef.nativeElement.value=gn.contact;
// this.isActiveRef.nativeElement.value=gn.isActive;

}

onUpdate(){
  this.isInEditMode=false
  let UPDATEID=this.editOBJ.stdId;

  let UPDATEOBJ:Istudent={
    fname :this.fnameRef.nativeElement.value,
    lname :this.lnameRef.nativeElement.value,
    email :this.emailRef.nativeElement.value,
    contact :this.contactRef.nativeElement.value,
    isActive:false,
    stdId:UPDATEID,

  }
  console.log(UPDATEID);
  let getIndex=this.stdArr.findIndex(n => n.stdId === UPDATEID)
  this.stdArr[getIndex]=UPDATEOBJ;
    this._snackBar.openSnackBar('The student is Updated successfully!!')

  this.fnameRef.nativeElement.value='';
    this.lnameRef.nativeElement.value='';
    this.emailRef.nativeElement.value='';
    this.contactRef.nativeElement.value='';

}




onRemove(index:number){
  console.log(index);
  let isconfirm= confirm(`Are you sure you want to Remove this ID ${index} `);
  if (isconfirm){
    this.stdArr.splice(index,1);
  }
    this._snackBar.openSnackBar('The student is Removed successfully!!')

}


}

