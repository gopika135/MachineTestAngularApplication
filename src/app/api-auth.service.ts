import { Injectable } from '@angular/core';
import{HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';

export interface usertab{
  id:number;
  name:string;
  gender:string;
  age:number;
  address:string;
  email:string;
  username:string;
  password:string;

}

export interface feedbackTab{
  fid:number;
  feedbackmsg:string;
}

const apiurl='http://localhost:5072/UserManage';
@Injectable({
  providedIn: 'root'
})
export class ApiAuthService {

  constructor(private http:HttpClient) { }

  createUser(user:any):Observable<any>{
   const url = apiurl + '/userinsertTab'; 

    const formData:FormData=new FormData();
    formData.append('name',user.name);
    formData.append('gender',user.gender);
    formData.append('age',user.age.toString());
    formData.append('address',user.address);
    formData.append('email',user.email);
    formData.append('username',user.username);
    formData.append('password',user.password);
    return this.http.post(url,formData);
  }

  login(credentials:any):Observable<any>{
    return this.http.post(apiurl+'/logintab',credentials);
  }

  getprofile(id:any):Observable<any>{
    return this.http.get<usertab>(apiurl+'/getwithid/'+id);
  }

  feedback(feed:any):Observable<any>{
    const url = apiurl + '/fdbck'; 
    const fdata:FormData=new FormData();
    fdata.append('feedbackmsg',feed.feedback);
    return this.http.post(url,fdata);


  }
  getfeedbacks():Observable<feedbackTab[]>{
     const url = apiurl + '/getfeedback'; 
  return this.http.get<feedbackTab[]>(url);
  }

  getTopFeedback(): Observable<any> {
  const url = apiurl+'/gettopfeedback';
  return this.http.get<any>(url);
}

}
