import { Component,OnInit } from '@angular/core';
import { ApiAuthService ,feedbackTab} from '../api-auth.service';
import {ActivatedRoute ,Router } from '@angular/router';

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.css']
})
export class AdminHomeComponent implements OnInit{


feedbacklist: feedbackTab[] = [];
topFeedback:string='';
   constructor(public rest:ApiAuthService,private route:ActivatedRoute,private router:Router){}

   ngOnInit(): void {
     {   this.rest.getfeedbacks().subscribe({
      next: (data) => {
        this.feedbacklist = data;
        console.log('Feedbacks loaded:', data);
      },
      error: (err) => {
        console.error('Failed to fetch feedbacks:', err);
      }
    });

     }
   }
  logout() {
  this.router.navigate(['/adminlog']); 
}

getTopmostfeedback():void{
   this.rest.getTopFeedback().subscribe({
      next: (res) => {
        this.topFeedback = res.topFeedback;
}

   });
  }
}

