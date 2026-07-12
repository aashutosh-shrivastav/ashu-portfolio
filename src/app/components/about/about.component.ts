import { Component } from '@angular/core';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  protected readonly quickFacts = [
    { icon: '📍', label: 'Based in', value: 'Pune, India' },
    { icon: '💼', label: 'Current Role', value: 'Senior Software Engineer @ Tech Mahindra' },
    { icon: '🎓', label: 'Education', value: 'B.Tech CS, IIT Dhanbad' },
    { icon: '🏆', label: 'JEE Advanced', value: 'AIR 3231' },
    { icon: '☕', label: 'Fuel', value: 'Chai & Curiosity' }
  ];
}
