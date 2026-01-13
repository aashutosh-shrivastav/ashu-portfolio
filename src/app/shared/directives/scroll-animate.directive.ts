import { Directive, ElementRef, Input, OnInit, OnDestroy, inject, PLATFORM_ID, Renderer2 } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[scrollAnimate]',
  standalone: true
})
export class ScrollAnimateDirective implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);
  
  private observer: IntersectionObserver | null = null;

  /** Animation type: 'fade-up' | 'fade-in' | 'fade-left' | 'fade-right' | 'scale' */
  @Input() animation: 'fade-up' | 'fade-in' | 'fade-left' | 'fade-right' | 'scale' = 'fade-up';
  
  /** Delay in milliseconds before animation starts */
  @Input() delay = 0;
  
  /** Duration of animation in milliseconds */
  @Input() duration = 600;
  
  /** Threshold for intersection observer (0-1) */
  @Input() threshold = 0.1;
  
  /** Whether to animate only once or every time element enters viewport */
  @Input() animateOnce = true;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.setupAnimation();
      this.setupObserver();
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private setupAnimation() {
    const el = this.el.nativeElement;
    
    // Set initial styles based on animation type
    this.renderer.setStyle(el, 'opacity', '0');
    this.renderer.setStyle(el, 'transition', `opacity ${this.duration}ms ease, transform ${this.duration}ms ease`);
    this.renderer.setStyle(el, 'transitionDelay', `${this.delay}ms`);
    
    switch (this.animation) {
      case 'fade-up':
        this.renderer.setStyle(el, 'transform', 'translateY(40px)');
        break;
      case 'fade-left':
        this.renderer.setStyle(el, 'transform', 'translateX(-40px)');
        break;
      case 'fade-right':
        this.renderer.setStyle(el, 'transform', 'translateX(40px)');
        break;
      case 'scale':
        this.renderer.setStyle(el, 'transform', 'scale(0.95)');
        break;
      case 'fade-in':
      default:
        this.renderer.setStyle(el, 'transform', 'translateY(0)');
        break;
    }
  }

  private setupObserver() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animate();
            if (this.animateOnce) {
              this.observer?.unobserve(entry.target);
            }
          } else if (!this.animateOnce) {
            this.resetAnimation();
          }
        });
      },
      { threshold: this.threshold }
    );

    this.observer.observe(this.el.nativeElement);
  }

  private animate() {
    const el = this.el.nativeElement;
    this.renderer.setStyle(el, 'opacity', '1');
    this.renderer.setStyle(el, 'transform', 'translate(0) scale(1)');
  }

  private resetAnimation() {
    this.setupAnimation();
  }
}
