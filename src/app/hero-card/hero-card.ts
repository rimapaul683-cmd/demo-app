import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-card.html',
  styleUrl: './hero-card.css',
})
export class HeroCardComponent {
  buttonLabel = 'Show message';
  message = '';
  isVisible = false;

  showMessage(): void {
    this.isVisible = true;
    this.message = 'Success comes to those who keep learning and never stop trying !';
  }
}
