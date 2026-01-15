import { Component, signal, OnInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  
  protected displayedText = signal('');
  protected showCursor = signal(true);
  
  private readonly fullText = 'Crafting Fintech Interfaces That Actually Make Sense';
  private typingIndex = 0;
  private typingInterval: ReturnType<typeof setInterval> | null = null;
  private cursorInterval: ReturnType<typeof setInterval> | null = null;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.startTypewriter();
      this.startCursorBlink();
    } else {
      // For SSR, show full text immediately
      this.displayedText.set(this.fullText);
    }
  }

  ngOnDestroy() {
    if (this.typingInterval) clearInterval(this.typingInterval);
    if (this.cursorInterval) clearInterval(this.cursorInterval);
  }

  private startTypewriter() {
    this.typingInterval = setInterval(() => {
      if (this.typingIndex < this.fullText.length) {
        this.displayedText.update(text => text + this.fullText[this.typingIndex]);
        this.typingIndex++;
      } else {
        if (this.typingInterval) clearInterval(this.typingInterval);
      }
    }, 50);
  }

  private startCursorBlink() {
    this.cursorInterval = setInterval(() => {
      this.showCursor.update(v => !v);
    }, 530);
  }

  scrollToProjects(event: Event) {
    event.preventDefault();
    if (isPlatformBrowser(this.platformId)) {
      const element = document.querySelector('#projects');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  scrollDown() {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
    }
  }
}
