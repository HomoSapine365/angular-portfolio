import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  roles = ['Python Full Stack Developer', 'Angular Developer', 'Django Developer'];
  currentRole = this.roles[0];
  index = 0;

  ngOnInit() {
    setInterval(() => {
      this.index = (this.index + 1) % this.roles.length;
      this.currentRole = this.roles[this.index];
    }, 3000);
  }

}
