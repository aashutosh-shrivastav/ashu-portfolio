import { Component, signal } from '@angular/core';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

interface Project {
  id: string;
  title: string;
  type: string;
  role: string;
  timeline: string;
  team?: string;
  challenge: string;
  solution: string;
  contributions: string[];
  techStack: string[];
  links?: { label: string; url: string }[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  protected expandedProject = signal<string | null>(null);

  protected readonly projects: Project[] = [
    {
      id: 'lms',
      title: 'Liquidity Management System',
      type: 'Enterprise Product @ Finastra',
      role: 'Frontend Lead & Full-Stack Developer',
      timeline: '2021 – Present',
      challenge: 'Banks needed a modern, scalable system to manage cash positions, forecasts, and liquidity across multiple accounts and currencies—without the clunky interfaces of legacy software.',
      solution: 'A ground-up, enterprise-grade Angular application that handles complex financial workflows with elegance.',
      contributions: [
        '🏗️ Architected from scratch — Built the entire client-side application using Angular 20',
        '🔄 Led major migration — Upgraded codebase from Angular 12 → 20, improving performance & maintainability',
        '📦 Created UI Component Library — Reusable, themeable components now used across multiple products',
        '🖼️ Dashboard Framework — Designed a flexible widget-based dashboard system for financial analytics',
        '📄 Client-Side PDF Generation — Integrated jsPDF for branded, on-demand report generation',
        '🌍 Multilingual & RTL Support — Full internationalization for global banking clients',
        '🎨 Branding Framework — Customer-specific theming and white-label customization',
        '🧱 Micro Frontend Architecture — Implemented Module Federation for scalable app composition',
        '🔐 RBAC Implementation — Secure, role-based access control for enterprise compliance'
      ],
      techStack: ['Angular 20', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Module Federation', 'jsPDF', 'Jest', 'Figma']
    },
    {
      id: 'vam',
      title: 'Virtual Account Management (VAM)',
      type: 'Enterprise Product @ Finastra',
      role: 'Full-Stack Developer',
      timeline: '2021 – 2023',
      challenge: 'Create a unified platform for managing virtual accounts with complex permission hierarchies, dynamic forms, and seamless integration with existing banking systems.',
      solution: 'A multilingual, accessible web application that simplifies virtual account operations for financial institutions.',
      contributions: [
        '📝 Dynamic Form Engine — JSON schema-driven forms that adapt to different account types',
        '🔗 SSO Integration — Seamless authentication with parent banking systems',
        '👥 Permission Management — Hash-based user permission control for granular access',
        '📊 Reports Framework — Export capabilities in CSV, Excel, and TSV formats',
        '🎛️ Dashboard Builder — User preference-driven dashboards with drag-and-drop widgets',
        '🎨 Theming System — Brand-specific customizations for enterprise clients',
        '🔬 Angular Elements POC — Explored web components for cross-framework compatibility',
        '📬 Async Workflows — Message queue integration for background processing'
      ],
      techStack: ['Angular 11', 'TypeScript', 'Spring Boot', 'REST APIs', 'SSO', 'Message Queues']
    },
    {
      id: 'sms',
      title: 'Sales Management System',
      type: 'Freelance / Collaborative Project',
      role: 'Technical Lead & Architect',
      timeline: 'Jan 2024 – Present',
      team: '3 Junior Engineers (Mentored)',
      challenge: 'A growing business needed an end-to-end solution to manage sales, inventory, payments, and shipments—across web and mobile.',
      solution: 'A full-stack sales platform with Android app, web dashboard, and integrated payment/logistics.',
      contributions: [
        '📱 Android Application — Native mobile interface for on-the-go sales management',
        '🖥️ Web Dashboard — Angular-based admin panel for inventory and analytics',
        '💳 Payment Integration — Razorpay implementation for seamless transactions',
        '🚚 Shipment API Integration — Third-party logistics tracking and management',
        '🔔 Real-time Notifications — Firebase push notifications for inventory alerts',
        '📧 Automated Alerts — Scheduled email notifications for stock management',
        '👨‍🏫 Team Leadership — Architecture decisions, sprint planning, code reviews, and mentoring'
      ],
      techStack: ['Angular', 'Node.js', 'Android', 'Firebase', 'Razorpay API', 'REST APIs']
    },
    {
      id: 'ui-lib',
      title: 'Angular UI Component Library',
      type: 'Open Source / Reusable Framework',
      role: 'Creator & Maintainer',
      timeline: 'Ongoing',
      challenge: 'Enterprise projects often reinvent the wheel with UI components, leading to inconsistency and wasted effort.',
      solution: 'A production-ready component library extracted from enterprise projects, designed for rapid fintech application development.',
      contributions: [
        '🧩 Modular, tree-shakeable components',
        '🎨 Theme-aware with CSS custom properties',
        '♿ Accessibility-first design (WCAG compliant)',
        '📚 Comprehensive documentation',
        '🧪 Full test coverage'
      ],
      techStack: ['Angular', 'TypeScript', 'SCSS', 'Jest', 'Storybook'],
      links: [
        { label: 'View on GitHub', url: 'https://github.com/aashutosh-shrivastav' }
      ]
    }
  ];

  toggleProject(projectId: string) {
    this.expandedProject.update(current => 
      current === projectId ? null : projectId
    );
  }

  isExpanded(projectId: string): boolean {
    return this.expandedProject() === projectId;
  }
}
