import { Component ,OnInit} from '@angular/core';
import { ApiAuthService } from '../api-auth.service';


@Component({
  selector: 'app-userregister',
  templateUrl: './userregister.component.html',
  styleUrls: ['./userregister.component.css']
})
export class UserregisterComponent implements OnInit {
  userData={name:'',gender:'',age:0,address:'',email:'',username:'',password:''};
  RegResponse:string='';
  constructor(public rest:ApiAuthService){}
  ngOnInit(): void {
    

  }

  adduserData():void{
    this.rest.createUser(this.userData)
    .subscribe(response=>{
      this.RegResponse=response.message;
    });
  }




}
