// components/service-card/service-card.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { EnergyService } from '../../models/service.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [CommonModule],
  host: { class: 'block h-full' },
  template: `
    <div 
      [class]="getCardClasses()"
      (click)="onToggleService()"
      [style.animation-delay]="animationDelay + 'ms'">
      
      <div *ngIf="service.highlight || service.featured" class="absolute -top-3 left-1/2 transform -translate-x-1/2">
        <div [class]="getBadgeClasses()">
          <i class="icon-star w-3 h-3"></i>
          {{ service.highlight ? 'Beliebt' : 'Empfohlen' }}
        </div>
      </div>
      
      <div class="p-8">
        <div class="flex items-center justify-between mb-6">
          <div [class]="getIconContainerClasses()">
            <i [class]="getIconClasses()"></i>
          </div>
          <div class="relative">
            <div class="transition-all w-7 h-7 rounded-xl flex items-center justify-center font-semibold text-[0.75rem]"
                 [ngClass]="getCheckboxUtilityClasses()">
              <span *ngIf="isSelected">✓</span>
            </div>
          </div>
        </div>
        
        <h3 [class]="getTitleClasses()">
          {{ service.name }}
        </h3>
        
        <p *ngIf="service.description" class="text-sm text-gray-500 mb-6">
          {{ service.description }}
        </p>
        
        <div class="space-y-3" *ngIf="!isFreeService">
          <div class="flex justify-between text-sm">
            <span class="text-gray-500">Kosten:</span>
            <span class="font-medium text-gray-700">{{ service.originalCost }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-500">Förderung:</span>
            <span class="font-medium text-gray-700">{{ service.subsidy }}</span>
          </div>
          <div class="border-t border-gray-200 pt-3">
            <div class="flex justify-between items-center">
              <span class="text-gray-700">Endpreis:</span>
              <span [class]="getPriceClasses()">{{ service.finalPrice }}</span>
            </div>
          </div>
        </div>

        <div class="space-y-4" *ngIf="isFreeService">
          <div class="flex justify-between items-center">
            <span class="text-gray-500">Kosten vor Förderung:</span>
            <span class="font-medium text-gray-700 text-right text-sm">{{ service.originalCost }}</span>
          </div>
          
          <div *ngIf="service.subsidy !== '0 €'" class="flex justify-between items-center">
            <span class="text-green-600">Förderung & Zuschuss:</span>
            <span class="font-semibold text-green-600">{{ service.subsidy }}</span>
          </div>
          
          <div class="border-t border-gray-200 pt-4">
            <div class="flex justify-between items-center">
              <span class="text-gray-700 font-medium">Preis nach Förderung:</span>
              <span class="text-2xl font-bold text-blue-600">{{ service.finalPrice }}</span>
            </div>
          </div>
        </div>
        
        <!-- <div *ngIf="service.subtext || service.subtext2 || service.finalPrice2" class="mt-6 pt-6 border-t border-gray-100 space-y-2">
          <div *ngIf="service.subtext" class="flex justify-between items-start text-sm">
            <span class="text-gray-500">Kosten:</span>
            <span class="text-gray-500 text-right">{{ service.subtext }}</span>
          </div>
          <div *ngIf="service.subtext2" class="flex justify-between items-start text-sm">
            <span class="text-gray-500">Förderung:</span>
            <span class="text-green-600 font-medium text-right">{{ service.subtext2 }}</span>
          </div>
          <div *ngIf="service.finalPrice2" class="flex justify-between items-center text-sm border-t border-gray-100 pt-2">
            <span class="text-gray-700">Endpreis:</span>
            <span class="text-blue-600 font-semibold">{{ service.finalPrice2 }}</span>
          </div>
        </div> -->
      </div>
    </div>
  `
})
export class ServiceCardComponent {
  @Input() service!: EnergyService;
  @Input() isSelected: boolean = false;
  @Input() isFreeService: boolean = false;
  @Input() animationDelay: number = 0;
  @Output() toggleService = new EventEmitter<string>();

  onToggleService(): void {
    this.toggleService.emit(this.service.id);
  }

  getCardClasses(): string {
    const baseClasses = 'group relative h-full flex flex-col bg-white/80 backdrop-blur-xl rounded-3xl border border-white/60 shadow-lg hover:shadow-xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2';
    
    if (this.service.highlight || this.service.featured) {
      const ringColor = this.service.highlight ? 'ring-green-500/50' : 'ring-blue-500/50';
      const scale = this.service.featured ? 'lg:scale-105' : '';
      return `${baseClasses} ring-2 ${ringColor} ${scale}`;
    }
    
    return baseClasses;
  }

  getCheckboxUtilityClasses(): string {
    const base = this.isFreeService
      ? 'bg-gradient-to-br from-green-500 to-emerald-600 shadow-[0_2px_4px_rgba(16,185,129,0.35),0_0_0_3px_rgba(16,185,129,0.2)]'
      : 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-[0_2px_4px_rgba(37,99,235,0.35),0_0_0_3px_rgba(59,130,246,0.15)]';
    const selected = this.isSelected
      ? (this.isFreeService
          ? 'shadow-[0_4px_10px_-2px_rgba(16,185,129,.55),0_0_0_3px_rgba(16,185,129,.25)] text-white'
          : 'shadow-[0_4px_10px_-2px_rgba(37,99,235,.5),0_0_0_3px_rgba(59,130,246,.25)] text-white')
      : 'text-transparent';
    return `${base} ${selected}`;
  }

  getBadgeClasses(): string {
    const baseClasses = 'text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1';
    const bgColor = this.service.highlight ? 'bg-green-500' : 'bg-blue-500';
    return `${baseClasses} ${bgColor}`;
  }

  getIconContainerClasses(): string {
    const baseClasses = 'rounded-2xl flex items-center justify-center group-hover:bg-opacity-80 transition-colors';
    const size = this.isFreeService ? 'w-12 h-12' : 'w-14 h-14';
    const bgColor = this.isFreeService ? 'bg-green-100 group-hover:bg-green-200' : 'bg-blue-100 group-hover:bg-blue-200';
    return `${baseClasses} ${size} ${bgColor}`;
  }

  getIconClasses(): string {
    const baseClasses = 'w-5 h-5';
    const color = this.isFreeService ? 'text-green-600' : 'text-blue-600';
    return `icon-${this.service.icon} ${baseClasses} ${color}`;
  }

  getTitleClasses(): string {
    const baseClasses = 'font-medium text-gray-900 mb-3 leading-tight';
    const size = this.isFreeService ? 'text-lg' : 'text-xl font-semibold';
    return `${baseClasses} ${size}`;
  }

  getPriceClasses(): string {
    const baseClasses = 'font-light';
    const color = this.isFreeService ? 'text-green-400' : 'text-blue-600';
    const size = this.isFreeService ? 'text-xl' : 'text-2xl';
    return `${baseClasses} ${size} ${color}`;
  }
}
