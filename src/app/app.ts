import { Component } from '@angular/core';
import { HeroCardComponent } from './hero-card/hero-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
