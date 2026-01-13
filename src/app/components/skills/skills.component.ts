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
        { name: 'Angular (9–21)', level: 100, years: '4+' },
        { name: 'TypeScript', level: 90, years: '4+' },
        { name: 'JavaScript', level: 90, years: '4+' },
        { name: 'HTML/CSS/SCSS', level: 90, years: '4+' },
        { name: 'React', level: 60, years: '1' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Java', level: 90, years: '4+' },
        { name: 'Spring Boot', level: 80, years: '4+' },
        { name: 'Node.js', level: 70, years: '2+' },
        { name: 'REST APIs', level: 90, years: '4+' },
        { name: 'PostgreSQL', level: 80, years: '4+' }
      ]
    }
  ];

  protected readonly tools = [
    { category: 'Version Control', items: 'Git, GitHub' },
    { category: 'CI/CD', items: 'Jenkins' },
    { category: 'Project Management', items: 'Jira, Agile/Scrum' },
    { category: 'Design', items: 'Figma' },
    { category: 'Testing', items: 'Jest, TestNG' },
    { category: 'Architecture', items: 'Micro Frontends, Module Federation' }
  ];

  protected readonly concepts = [
    { icon: '🧩', text: 'Component-Driven Development' },
    { icon: '🎨', text: 'Design Systems & Theming' },
    { icon: '🌐', text: 'Multilingual & Accessible UIs' },
    { icon: '📊', text: 'Dashboard & Data Visualization' },
    { icon: '🔐', text: 'Role-Based Access Control' },
    { icon: '⚡', text: 'Performance Optimization' }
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
