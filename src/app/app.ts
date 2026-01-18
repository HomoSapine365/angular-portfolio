import { Component, signal } from '@angular/core';
import { Navbar } from './core/navbar/navbar';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Skills } from './pages/skills/skills';
import { Contact } from './pages/contact/contact';
import { Footer } from './core/footer/footer';
import { AfterViewInit } from '@angular/core';
import { Projects } from './pages/projects/projects';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Home, About, Skills, Contact, Projects, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit{
  ngAfterViewInit() {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.animate')
      .forEach(el => observer.observe(el));
  }
}
