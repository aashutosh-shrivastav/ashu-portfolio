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
      value: 'aashutosh.s.shrivastav@gmail.com',
      href: 'mailto:aashutosh.s.shrivastav@gmail.com'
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
    { icon: '🏛️', text: 'Lead frontend architecture for complex, user-facing products' },
    { icon: '🚀', text: 'Scale fintech applications that handle real-world financial workflows' },
    { icon: '🎨', text: 'Build design systems that accelerate development across teams' },
    { icon: '👥', text: 'Mentor engineers and contribute to team growth' }
  ];

  protected readonly currentYear = new Date().getFullYear();
}
