import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // ✅ For ngModel
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UserregisterComponent } from './userregister/userregister.component';
import { UserloginComponent } from './userlogin/userlogin.component';
import { HttpClientModule } from '@angular/common/http';
import { UserprofileComponent } from './userprofile/userprofile.component';
import { MainhomeComponent } from './mainhome/mainhome.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { AdminHomeComponent } from './admin-home/admin-home.component';


@NgModule({
  declarations: [
    AppComponent,
    UserregisterComponent,
    UserloginComponent,
    UserprofileComponent,
    MainhomeComponent,
    AdminloginComponent,
    AdminHomeComponent
  ],
  imports: [
     BrowserModule,
    FormsModule,           
    AppRoutingModule,      
    HttpClientModule
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
