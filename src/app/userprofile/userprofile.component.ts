import { Component,OnInit } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { ApiAuthService } from '../api-auth.service';

@Component({
  selector: 'app-userprofile',
  templateUrl: './userprofile.component.html',
  styleUrls: ['./userprofile.component.css']
})
export class UserprofileComponent implements OnInit {


  userData={name:'',email:''};
  feedData={feedbackmsg:''};
  fresp='';
  constructor(public rest:ApiAuthService,private route:ActivatedRoute,private router:Router){}
  ngOnInit(){
    const uId=this.route.snapshot.paramMap.get('id');
    if(uId!==null && uId!==undefined){
      this.rest.getprofile(uId).subscribe(uData=>{
        this.userData=uData;
     
      });
    }
  }

    addfeedback():void{
  
    this.rest.feedback(this.feedData)
    .subscribe(response=>{
       this.fresp=response.message;
    }
      
    )

  }


  logout() {
  this.router.navigate(['/login']); 
}
}

