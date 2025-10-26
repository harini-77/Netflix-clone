import { Component, inject } from '@angular/core';
import { BG_IMG_URL, LOGO_URL } from '../../constants/config';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../pages/services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  logoUrl = LOGO_URL;
  bgUrl = BG_IMG_URL;

  email!:string;
  password!:string;
  loginService=inject(LoginService);
  router=inject(Router);

  onSubmit(){
    if(!this.email || !this.password){
      alert("Please enter email or password");
      return;
    }
    this.loginService.login(this.email,this.password);
    this.router.navigateByUrl("/browse");
  }

}
