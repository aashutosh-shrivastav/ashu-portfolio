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
      title: 'Liquidity Management System (FLM)',
      type: 'Enterprise Product @ Finastra',
      role: 'Frontend Lead & Full-Stack Engineer',
      timeline: '2023 – 2026',
      challenge: 'Banks needed a modern platform to manage liquidity, intercompany loans, dashboards, and cash positions without relying on legacy interfaces.',
      solution: 'A scalable, enterprise-grade Angular application that modernized banking workflows with reusable UI building blocks and strong UX.',
      contributions: [
        '🏗️ Built the client-side application from the ground up using Angular 14–20',
        '🔄 Led the Angular migration from v18 to v20 and improved maintainability',
        '📦 Owned a branding module and 90+ reusable UI components for cross-product use',
        '📄 Built a client-side PDF generation engine with jsPDF for finance reporting',
        '🧪 Implemented Jest and TestNg-backed testing for quality and regression safety',
        '🌐 Delivered responsive, multilingual, and design-driven experiences from Figma prototypes',
        '🧱 Contributed to dashboard BFF architecture and core library development'
      ],
      techStack: ['Angular 14–20', 'TypeScript', 'Java 17', 'PostgreSQL', 'jsPDF', 'Jest', 'TestNg', 'Swagger', 'Storybook']
    },
    {
      id: 'vam',
      title: 'Virtual Account Management (VAM / FVA)',
      type: 'Enterprise Product @ Finastra',
      role: 'Full-Stack Engineer',
      timeline: '2021 – 2023',
      challenge: 'The product needed a unified experience for virtual accounts, workflows, reports, and reconciliations across complex banking processes.',
      solution: 'A multilingual, accessible platform that simplified transaction banking operations while keeping permissions and workflows robust.',
      contributions: [
        '🧩 Built an OWASP-compliant reusable component library with 30+ Angular components',
        '🌍 Delivered RTL, bidirectional UI, and multilingual support for global users',
        '🔐 Implemented role-based access control and granular permission management',
        '📝 Developed dynamic forms driven by JSON schemas for flexible workflows',
        '📬 Integrated IBM MQ for asynchronous event processing and reconciliation flows'
      ],
      techStack: ['Angular 11–16', 'TypeScript', 'Java', 'PostgreSQL', 'IBM MQ', 'REST APIs', 'MyBatis']
    },
    {
      id: 'ui-lib',
      title: 'Ash UI Lib',
      type: 'Open Source / Reusable Framework',
      role: 'Creator & Maintainer',
      timeline: 'Ongoing',
      challenge: 'Enterprise teams often reinvent UI components, creating inconsistency and slowing delivery across products.',
      solution: 'A production-ready Angular component library focused on performance, accessibility, and reusable fintech patterns.',
      contributions: [
        '🧩 Built modular, tree-shakeable components for high-performance dashboards',
        '🎨 Added theming with CSS custom properties and Material Design 3 patterns',
        '♿ Designed around WCAG 2.1 AA accessibility and keyboard usability',
        '📊 Included data-grid, dynamic form, chart, and dashboard building blocks',
        '📚 Structured the library with Storybook documentation and test coverage'
      ],
      techStack: ['Angular 20+', 'TypeScript', 'Material Design 3', 'ECharts', 'Storybook', 'SCSS'],
      links: [
        { label: 'View on GitHub', url: 'https://github.com/aashutosh-shrivastav/ash-ui-lib' }
      ]
    },
    {
      id: 'ml-poc',
      title: 'Cashflow Forecasting AI',
      type: 'Personal Fintech POC',
      role: 'Creator & Maintainer',
      timeline: 'Ongoing',
      challenge: 'Treasury teams needed explainable forecasting tools that could surface what-if scenarios and model trustworthiness.',
      solution: 'A full-stack fintech prototype that combines Angular, FastAPI, and ML models for intelligent cashflow forecasting.',
      contributions: [
        '🤖 Implemented a multi-model ML strategy router for cold-start and maturity scenarios',
        '📈 Explored Quantile Regression, Temporal Fusion Transformer, and XGBoost approaches',
        '🧠 Built SHAP-based explainability to surface model decisions clearly',
        '🔄 Added disruption scenario analysis for supply chain and capex shocks',
        '🗄️ Designed a bitemporal data pipeline with drift detection and forecasting readiness'
      ],
      techStack: ['Angular 21', 'FastAPI', 'LightGBM', 'PostgreSQL', 'SHAP', 'Python'],
      links: [
        { label: 'View on GitHub', url: 'https://github.com/aashutosh-shrivastav/cashflow-forecasting-ai' }
      ]
    },
    {
      id: 'sales-app',
      title: 'Sales Management System',
      type: 'Freelance Contribution',
      role: 'Technical Consultant',
      timeline: 'Short Engagement',
      challenge: 'A growing business needed an end-to-end solution to manage sales, inventory, payments, and shipments—across web and mobile.',
      solution: 'Delivered a full-stack platform with Android, web dashboard, payment integration, and logistics tracking for sales operations.',
      contributions: [
        '📱 Built a native Android interface for on-the-go sales management',
        '🖥️ Delivered an Angular web dashboard for inventory, analytics, and admin workflows',
        '💳 Integrated Razorpay for seamless payment processing',
        '🚚 Connected third-party shipment APIs for logistics tracking and order fulfilment',
        '🔔 Added Firebase push notifications for stock and order alerts',
        '📧 Implemented scheduled email notifications for inventory and sales updates',
        '👨‍🏫 Guided architecture decisions, code reviews, and mentored 3 junior engineers'
      ],
      techStack: ['Android', 'Angular', 'TypeScript', 'Razorpay', 'Firebase', 'REST APIs'],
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
