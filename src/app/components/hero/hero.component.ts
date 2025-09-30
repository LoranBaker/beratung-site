// components/hero/hero.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <div class="pt-20 pb-32 px-4 sm:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto text-center">
        <h1 class="text-4xl md:text-5xl font-light text-slate-900 mb-4 leading-tight">
          <span class="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
            Preisübersicht
          </span>
          über unsere Beratungen & Dienstleistungen
        </h1>
        <p class="mt-3 text-base md:text-lg text-blue-700/90 font-medium tracking-wide uppercase">
          Einfach. Maximale Energie, Strom und CO₂-Steuer einsparen
        </p>
      </div>
    </div>
  `
})
export class HeroComponent {}
