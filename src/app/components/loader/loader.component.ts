import { Component, signal, inject, PLATFORM_ID, OnInit, Output, EventEmitter } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  template: `
    <div class="loader" [class.hidden]="isHidden()">
      <div class="loader-content">
        <div class="coffee-cup">
          <div class="cup-body">
            <div class="coffee-fill"></div>
            <div class="steam">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div class="cup-handle"></div>
        </div>
        <p class="loader-text">Brewing something good...</p>
        <span class="loader-emoji">☕</span>
      </div>
    </div>
  `,
  styles: [`
    .loader {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: var(--color-bg-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.6s ease, visibility 0.6s ease;
      
      &.hidden {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
      }
    }

    .loader-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-lg);
      animation: fadeInUp 0.8s ease;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    // Coffee cup animation
    .coffee-cup {
      position: relative;
      display: flex;
      align-items: center;
    }

    .cup-body {
      width: 60px;
      height: 70px;
      background: linear-gradient(135deg, #2a2a2a, #1a1a1a);
      border-radius: 0 0 30px 30px;
      position: relative;
      overflow: hidden;
      border: 2px solid var(--color-border);
    }

    .coffee-fill {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 0;
      background: linear-gradient(180deg, #8B4513, #5D3A1A);
      animation: fillCoffee 2s ease-in-out infinite;
      border-radius: 0 0 28px 28px;
    }

    @keyframes fillCoffee {
      0%, 100% {
        height: 20%;
      }
      50% {
        height: 80%;
      }
    }

    .steam {
      position: absolute;
      top: -20px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 4px;

      span {
        display: block;
        width: 3px;
        height: 20px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: var(--radius-full);
        animation: steam 1.5s ease-in-out infinite;

        &:nth-child(2) {
          animation-delay: 0.3s;
          height: 25px;
        }

        &:nth-child(3) {
          animation-delay: 0.6s;
        }
      }
    }

    @keyframes steam {
      0%, 100% {
        opacity: 0;
        transform: translateY(0) scaleY(0.5);
      }
      50% {
        opacity: 1;
        transform: translateY(-10px) scaleY(1);
      }
    }

    .cup-handle {
      width: 20px;
      height: 30px;
      border: 3px solid var(--color-border);
      border-left: none;
      border-radius: 0 15px 15px 0;
      margin-left: -2px;
    }

    .loader-text {
      font-family: var(--font-mono);
      font-size: var(--text-base);
      color: var(--color-text-secondary);
      letter-spacing: 0.05em;
      animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% {
        opacity: 0.6;
      }
      50% {
        opacity: 1;
      }
    }

    .loader-emoji {
      font-size: 2rem;
      animation: bounce 1s ease-in-out infinite;
    }

    @keyframes bounce {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-10px);
      }
    }
  `]
})
export class LoaderComponent implements OnInit {
  private platformId = inject(PLATFORM_ID);
  
  protected isHidden = signal(false);
  @Output() loadingComplete = new EventEmitter<void>();

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      // Hide loader after a minimum display time for effect
      setTimeout(() => {
        this.isHidden.set(true);
        // Emit after transition completes
        setTimeout(() => {
          this.loadingComplete.emit();
        }, 600);
      }, 2000);
    }
  }
}
