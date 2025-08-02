import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserregisterComponent } from './userregister/userregister.component';
import { UserloginComponent } from './userlogin/userlogin.component';
import { UserprofileComponent } from './userprofile/userprofile.component';
import { AppComponent } from './app.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { AdminHomeComponent } from './admin-home/admin-home.component';
import { MainhomeComponent } from './mainhome/mainhome.component';

const routes: Routes = [
  {path:'',component:MainhomeComponent},
  {path:'appc',component:AppComponent},
  {path:'reg', component:UserregisterComponent},
 {path:'login',component:UserloginComponent},
 {path:'profile/:id',component:UserprofileComponent},
 {path:'adminlog',component:AdminloginComponent},
 {path:'adminhome',component:AdminHomeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
