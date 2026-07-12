import { Component } from '@angular/core';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

interface TimelineEvent {
  year: string;
  events: {
    icon: string;
    title: string;
    subtitle: string;
    isCurrent?: boolean;
  }[];
}

@Component({
  selector: 'app-journey',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './journey.component.html',
  styleUrl: './journey.component.scss'
})
export class JourneyComponent {
  protected readonly timeline: TimelineEvent[] = [
    {
      year: '2026',
      events: [
        {
          icon: '📍',
          title: 'Senior Software Engineer @ Tech Mahindra',
          subtitle: 'Leading delivery and technical strategy for modern enterprise platforms',
          isCurrent: true
        }
      ]
    },
    {
      year: '2025',
      events: [
        {
          icon: '🚀',
          title: 'Led Angular migration and platform modernization @ Finastra',
          subtitle: 'Moved core banking experiences forward from Angular 18 to 20'
        }
      ]
    },
    {
      year: '2024',
      events: [
        {
          icon: '🏗️',
          title: 'Built micro frontend architecture and reusable UI systems',
          subtitle: 'Module Federation and shared component foundations across products'
        }
      ]
    },
    {
      year: '2023',
      events: [
        {
          icon: '⬆️',
          title: 'Promoted to Software Engineer @ Finastra',
          subtitle: 'Recognized for strong ownership and consistent delivery'
        },
        {
          icon: '🎨',
          title: 'Developed dashboard frameworks and branding modules',
          subtitle: 'Enabled reusable analytics and white-label experiences'
        }
      ]
    },
    {
      year: '2021',
      events: [
        {
          icon: '🎯',
          title: 'Joined Finastra as Associate Software Engineer',
          subtitle: 'Started my career in enterprise fintech products'
        }
      ]
    },
    {
      year: '2020',
      events: [
        {
          icon: '🎓',
          title: 'Graduated from IIT Dhanbad',
          subtitle: 'B.Tech in Computer Science & Engineering'
        }
      ]
    },
    {
      year: '2015',
      events: [
        {
          icon: '🏆',
          title: 'JEE Advanced AIR 3231',
          subtitle: 'Among the top performers in a 1.5M+ aspirant cohort'
        }
      ]
    }
  ];
}
