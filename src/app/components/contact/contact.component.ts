import { Component } from '@angular/core';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  protected readonly contactMethods = [
    {
      icon: 'email',
      label: 'Email',
      value: 'ashuism7@gmail.com',
      href: 'mailto:ashuism7@gmail.com'
    },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/aashutosh-shrivastav',
      href: 'https://www.linkedin.com/in/aashutosh-shrivastav-542405187/'
    },
    {
      icon: 'github',
      label: 'GitHub',
      value: 'github.com/aashutosh-shrivastav',
      href: 'https://github.com/aashutosh-shrivastav'
    }
  ];

  protected readonly opportunities = [
    { icon: '🏛️', text: 'Lead frontend architecture and technical strategy for complex products' },
    { icon: '🚀', text: 'Build scalable fintech platforms that handle real-world financial workflows' },
    { icon: '🎨', text: 'Create design systems and reusable engineering patterns across teams' },
    { icon: '👥', text: 'Mentor engineers and help shape high-performing delivery practices' }
  ];

  protected readonly currentYear = new Date().getFullYear();
}
