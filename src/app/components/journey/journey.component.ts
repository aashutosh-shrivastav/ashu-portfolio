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
          title: 'Seeking Senior Engineering Roles',
          subtitle: 'Ready for the next challenge in fintech/product companies',
          isCurrent: true
        }
      ]
    },
    {
      year: '2025',
      events: [
        {
          icon: '🚀',
          title: 'Led Angular 20 Migration @ Finastra',
          subtitle: 'Modernized entire product suite'
        },
        {
          icon: '📱',
          title: 'Launched Sales Management System',
          subtitle: 'Mentored 3 junior engineers'
        }
      ]
    },
    {
      year: '2024',
      events: [
        {
          icon: '🏗️',
          title: 'Built Micro Frontend Architecture',
          subtitle: 'Module Federation implementation'
        },
        {
          icon: '📦',
          title: 'Created UI Component Library',
          subtitle: 'Now used across multiple products'
        }
      ]
    },
    {
      year: '2023',
      events: [
        {
          icon: '⬆️',
          title: 'Promoted to Software Engineer',
          subtitle: 'Recognized for consistent delivery'
        },
        {
          icon: '🎨',
          title: 'Developed Dashboard Framework',
          subtitle: 'Reusable widget system for analytics'
        }
      ]
    },
    {
      year: '2021',
      events: [
        {
          icon: '🎯',
          title: 'Joined Finastra as Associate Software Engineer',
          subtitle: 'Started journey in enterprise fintech'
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
          subtitle: 'Among top 0.3% of 1.5M+ aspirants'
        }
      ]
    }
  ];
}
