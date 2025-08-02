import { Component } from '@angular/core';
import { ApiAuthService } from '../api-auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-userlogin',
  templateUrl: './userlogin.component.html',
  styleUrls: ['./userlogin.component.css']
})
export class UserloginComponent {

  logData={username:'',password:''};
  loginResponse:string='';
  constructor(private authservice:ApiAuthService, private router:Router){}
  onLogin() {
  this.authservice.login(this.logData)
    .subscribe(
      response => {
        const uid = response?.userId;
        if (uid === undefined) {
          this.loginResponse = response.message;
        } else {
          this.router.navigate(['/profile', uid]);
        }
      },
      error => {
        if (error?.error?.message) {
          this.loginResponse = error.error.message;
        } else if (typeof error === 'string') {
          this.loginResponse = error;
        } else {
          this.loginResponse = 'An unknown error occurred';
        }
      }
    );
}

}
