import { Component, OnInit } from '@angular/core';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginData = {
    username: '',
    password: ''
  };

  constructor(private login: LoginService) {

  }

  ngOnInit(): void {

  }

  formSubmit(): void {
    console.log('login btn clicked');
    if (this.loginData.username == null || this.loginData.username.trim() === '') {
      window.alert('username is required');
      return;
    }

    // req server to generate token
    this.login.generateToken(this.loginData).subscribe(
      (data: any) => {
        this.login.loginUser(data.token);
        console.log(data);

        this.login.getCurrentUser().subscribe(
          (user: any) => {
            this.login.setUser(user);
            console.log(user);

            if (this.login.getUserRole() === 'ROLE_ADMIN') {
              window.location.href = '/admin';
            } else if (this.login.getUserRole() === 'ROLE_DOCTOR') {
              window.location.href = '/doctor';
            } else {
              this.login.logout();
            }
          }
        );
      }
    );
  }
}


