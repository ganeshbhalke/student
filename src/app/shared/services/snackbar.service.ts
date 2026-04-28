import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";


@Injectable({
    providedIn:"root"
})
//just ty class
export class SnackBarService{
    constructor(
        private _matSnackbar : MatSnackBar
    ){}

    openSnackBar(msg:string){
        this._matSnackbar.open(msg, "Close",{
            duration:3000,
            horizontalPosition:'left',
            verticalPosition:'top'
        })
    
    }
}