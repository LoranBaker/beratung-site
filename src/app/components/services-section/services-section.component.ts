// components/services-section/services-section.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { EnergyService } from '../../models/service.model';
import { CommonModule } from '@angular/common';
import { ServiceCardComponent } from "../service-card/service-card.component";

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [CommonModule, ServiceCardComponent],
  template: `
    <div class="px-4 sm:px-6 lg:px-8 mb-32">
      <div [class]="getContainerClasses()">
        <div class="text-center mb-20">
          <h2 class="text-5xl font-extralight text-gray-900 mb-6">
            {{ title }}
          </h2>
          <div [class]="getDividerClasses()"></div>
        </div>
        
        <div [class]="getGridClasses()">
          <app-service-card
            *ngFor="let service of services; let i = index"
            [service]="service"
            [isSelected]="selectedServices.includes(service.id)"
            [isFreeService]="isFreeService"
            [animationDelay]="getAnimationDelay(i)"
            (toggleService)="onToggleService($event)">
          </app-service-card>
        </div>
      </div>
    </div>
  `
})
export class ServicesSectionComponent {
  @Input() title: string = '';
  @Input() services: EnergyService[] = [];
  @Input() selectedServices: string[] = [];
  @Input() isFreeService: boolean = false;
  @Output() toggleService = new EventEmitter<string>();

  onToggleService(serviceId: string): void {
    this.toggleService.emit(serviceId);
  }

  getContainerClasses(): string {
    return this.isFreeService ? 'max-w-6xl mx-auto' : 'max-w-7xl mx-auto';
  }

  getDividerClasses(): string {
    const baseClasses = 'w-24 h-1 mx-auto rounded-full';
    const color = this.isFreeService ? 'bg-green-500' : 'bg-blue-500';
    return `${baseClasses} ${color}`;
  }

  getGridClasses(): string {
    return this.isFreeService 
      ? 'grid auto-rows-fr grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
      : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8';
  }

  getAnimationDelay(index: number): number {
    return this.isFreeService ? index * 100 : index * 50;
  }
}

