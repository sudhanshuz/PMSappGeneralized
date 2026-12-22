import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {

  constructor(private userService: UserService) {}

  public User = {
    name: '',
    fullName: '',
    contact: '',
    email: '',
    password: '',
  };

  ngOnInit(): void {}

  formSubmit() {
    this.userService.addUser(this.User).subscribe({
      next: () => alert('Successfully registered!! Please proceed with login'),

      error: (e) => {
        console.error('Registration failed:', e);
        console.error('Status:', e.status);
        console.error('Message:', e.message);
        console.error('Backend response:', e.error);

        alert('Something went wrong');
      },

      complete: () => console.info('complete')
    });
  }
}

