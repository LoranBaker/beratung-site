import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feature-info-card',
  standalone: true,
  imports: [CommonModule],
  host: { class: 'block h-full' },
  template: `
    <div class="relative h-full flex flex-col p-10 sm:p-8 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/90 to-white/75 border border-white/60 shadow-[0_4px_12px_-2px_rgba(59,130,246,0.08),0_10px_25px_-5px_rgba(30,58,138,0.06)] transition-all duration-[350ms] ease-out group hover:shadow-[0_8px_24px_-6px_rgba(59,130,246,0.25),0_18px_35px_-8px_rgba(30,58,138,0.25)] hover:-translate-y-1 hover:border-white/80">
      
      <!-- Gradient border overlay -->
      <div class="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-[400ms] ease-out bg-gradient-to-br from-blue-500/35 via-indigo-500/25 to-blue-500/15 p-px [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] [-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor]"></div>
      
      <!-- Header section -->
      <div class="flex items-start gap-4 mb-6 relative z-10" *ngIf="title || icon">
        <div *ngIf="icon" class="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-105 group-hover:shadow-blue-500/40 transition-transform duration-300">
          <span class="text-2xl">{{ icon }}</span>
        </div>
  <!-- Increased font size for title (was 1.85/1.55rem) -->
  <h2 *ngIf="title" class="text-[2rem] sm:text-[1.7rem] font-semibold text-gray-900 leading-snug pt-1">{{ title }}</h2>
      </div>
      
      <!-- Paragraphs section -->
      <div *ngIf="paragraphs?.length" class="text-slate-600 relative z-10">
  <p *ngFor="let p of paragraphs; let isLast = last" 
     [class]="'text-[1.12rem] sm:text-[1.02rem] leading-[1.65rem] sm:leading-[1.5rem]' + (!isLast ? ' mb-[1.15rem]' : '')">
          {{ p }}
        </p>
      </div>
      
      <!-- Bullets section -->
      <ul *ngIf="bullets?.length" class="space-y-3 mt-auto relative z-10">
        <li *ngFor="let b of bullets" class="relative pl-[2.15rem] text-[1.12rem] sm:text-[1.02rem] leading-[1.65rem] sm:leading-[1.5rem] text-slate-800 flex items-start">
          <!-- Bullet background circle -->
          <span class="absolute left-[0.28rem] top-1/2 -translate-y-1/2 w-[1.1rem] h-[1.1rem] rounded-[0.58rem] bg-gradient-to-br from-blue-500 to-blue-600 shadow-[0_2px_4px_rgba(37,99,235,0.35),0_0_0_3px_rgba(59,130,246,0.15)]"></span>
          <!-- Checkmark -->
          <span class="absolute left-[0.62rem] top-1/2 -translate-y-[52%] text-[0.75rem] text-white font-semibold leading-none">✓</span>
          {{ b }}
        </li>
      </ul>
    </div>
  `
})
export class FeatureInfoCardComponent {
  @Input() title: string | undefined;
  @Input() icon: string | undefined;
  @Input() paragraphs: string[] | undefined;
  @Input() bullets: string[] | undefined;
}