import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adminlogin',
  templateUrl: './adminlogin.component.html',
  styleUrls: ['./adminlogin.component.css']
})
export class AdminloginComponent  {
admindata={username:'',password:''};
adminresp:string='';
constructor( private router:Router){}
 adminlogin(): void {
    if (
      this.admindata.username === 'admin' &&
      this.admindata.password === 'admin123'
    ) {
      this.router.navigate(['/adminhome']);
    } else {
      this.adminresp = 'Invalid admin credentials';
    }
  }

}
