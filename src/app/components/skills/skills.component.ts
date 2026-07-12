import { Component, signal, inject, PLATFORM_ID, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

interface Skill {
  name: string;
  level: number; // 0-100
  years: string;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements AfterViewInit {
  private platformId = inject(PLATFORM_ID);

  @ViewChild('skillsSection') skillsSection!: ElementRef;

  protected animateSkills = signal(false);

  protected readonly skillCategories: SkillCategory[] = [
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular (11–21)', level: 100, years: '5+' },
        { name: 'TypeScript', level: 95, years: '5+' },
        { name: 'HTML/CSS/SCSS', level: 95, years: '5+' },
        { name: 'Material Design / Storybook', level: 85, years: '3+' },
        { name: 'React', level: 60, years: '1' }
      ]
    },
    {
      title: 'Backend & Data',
      skills: [
        { name: 'Java', level: 95, years: '5+' },
        { name: 'Spring Boot', level: 90, years: '4+' },
        { name: 'FastAPI', level: 75, years: '1+' },
        { name: 'REST APIs / Microservices', level: 95, years: '5+' },
        { name: 'PostgreSQL / Oracle', level: 85, years: '4+' }
      ]
    }
  ];

  protected readonly tools = [
    { category: 'Version Control', items: 'Git, GitHub, GitHub Actions' },
    { category: 'CI/CD', items: 'Jenkins, Docker, SonarQube' },
    { category: 'Project Management', items: 'Jira, Confluence, Agile/Scrum' },
    { category: 'Design', items: 'Figma, Material Design' },
    { category: 'Testing', items: 'Jest, TestNG, TDD' },
    { category: 'Architecture', items: 'Micro Frontends, Module Federation, AWS' }
  ];

  protected readonly concepts = [
    { icon: '🧩', text: 'Design Patterns & TDD' },
    { icon: '🎨', text: 'Design Systems & Theming' },
    { icon: '🌐', text: 'Multilingual & Accessible UIs' },
    { icon: '📊', text: 'Dashboards & Data Visualization' },
    { icon: '🔐', text: 'Role-Based Access Control' },
    { icon: '⚡', text: 'Performance & Scalable Architecture' }
  ];

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.setupIntersectionObserver();
    }
  }

  private setupIntersectionObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animateSkills.set(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (this.skillsSection?.nativeElement) {
      observer.observe(this.skillsSection.nativeElement);
    }
  }

  getSkillLevel(level: number): string {
    if (level >= 90) return 'Expert';
    if (level >= 70) return 'Advanced';
    if (level >= 50) return 'Intermediate';
    return 'Familiar';
  }
}
