// components/dashboard/dashboard.component.ts
import { Component, HostListener, OnInit } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { ContactComponent } from '../contact/contact.component';
import { ServicesSectionComponent } from '../services-section/services-section.component';
import { CtaComponent } from '../cta/cta.component';
import { FooterComponent } from '../footer/footer.component';
import { FeatureInfoCardComponent } from '../feature-info-card/feature-info-card.component';
import { EnergyServiceService } from '../../services/energy-service.service';
import { EnergyService } from '../../models/service.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent, 
    ContactComponent, 
    ServicesSectionComponent, 
    CtaComponent, 
    FooterComponent, 
    FeatureInfoCardComponent
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 relative">
      <div class="absolute inset-0 overflow-hidden">
        <div 
          class="absolute top-20 right-20 w-96 h-96 bg-blue-200 rounded-full opacity-30 blur-3xl"
          [style.transform]="'translateY(' + (scrollY * 0.2) + 'px)'">
        </div>
        <div 
          class="absolute bottom-20 left-20 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl"
          [style.transform]="'translateY(' + (scrollY * -0.1) + 'px)'">
        </div>
      </div>

      <div class="relative z-10">
        <app-hero></app-hero>

        <!-- Info Cards Section -->
        <section class="px-4 sm:px-6 lg:px-8 -mt-8 mb-28">
          <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-10">
            <app-feature-info-card
              icon="🏠"
              title="Warum überhaupt Sanieren?"
              [paragraphs]="[
                'Eine energetische Sanierung optimiert die Energieeffizienz eines Gebäudes durch gezielte bauliche Maßnahmen, was zu spürbaren Kosteneinsparungen bei Heizung, Warmwasseraufbereitung und Belüftung führt. Dies ist besonders relevant vor dem Hintergrund steigender Energiepreise.',
                'Gleichzeitig trägt die Sanierung zur Reduzierung des CO2-Ausstoßes bei und fördert den Einsatz erneuerbarer Energien, was einen wertvollen Beitrag zur Umweltschonung darstellt.'
              ]">
            </app-feature-info-card>
            <app-feature-info-card
              icon="⚡"
              title="Was bringt die Modernisierung?"
              [bullets]="[
                'Wohnwerterhöhung',
                'Verbesserte Wohnqualität',
                'Niedrigere Energie- & CO2-Kosten',
                'Wertsteigerung und Rentabilität',
                'Langfristige Mieterbindung',
                'Vermeidung von Wertverlust',
                'Versorgungssicherheit eigener Strom',
                'Unabhängigkeit durch Wärmepumpen'
              ]">
            </app-feature-info-card>
          </div>
        </section>

        <app-contact></app-contact>

        <!-- Free Services Section -->
        <app-services-section
          title="Kostenfreier Service"
          [services]="freeServices"
          [selectedServices]="selectedServices"
          [isFreeService]="true"
          (toggleService)="toggleService($event)">
        </app-services-section>

        <!-- Paid Services Section -->
        <app-services-section
          title="Kostenpflichtiger Service"
          [services]="paidServices"
          [selectedServices]="selectedServices"
          [isFreeService]="false"
          (toggleService)="toggleService($event)">
        </app-services-section>

        <!-- Modern Floating Selection Summary -->
        <div *ngIf="selectedServices.length > 0" 
             class="fixed bottom-6 right-6 z-40 bg-white rounded-3xl shadow-2xl border border-gray-100 max-w-sm w-full mx-4 sm:mx-0 sm:w-80 transform transition-all duration-300 hover:scale-105">
          <!-- Header -->
          <div class="flex items-center justify-between p-6 border-b border-gray-100">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
              <h4 class="font-bold text-gray-900 text-lg">Ihre Auswahl</h4>
            </div>
            <button 
              (click)="clearAllSelections()"
              class="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          
          <!-- Services List -->
          <div class="p-6 space-y-3 max-h-64 overflow-y-auto">
            <div *ngFor="let serviceName of getSelectedServiceNames()" 
                 class="flex items-start gap-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <span class="text-gray-700 text-sm font-medium leading-relaxed">{{ serviceName }}</span>
            </div>
          </div>
          
          <!-- Footer -->
          <div class="p-6 border-t border-gray-100 bg-gray-50 rounded-b-3xl">
            <div class="flex items-center justify-between mb-4">
              <span class="text-sm font-semibold text-gray-600">
                {{ selectedServices.length }} {{ selectedServices.length === 1 ? 'Service' : 'Services' }} ausgewählt
              </span>
            </div>
            <div class="flex gap-3">
              <button 
                (click)="clearAllSelections()"
                class="flex-1 px-4 py-2 text-sm font-semibold text-gray-600 border-2 border-gray-200 rounded-xl hover:bg-gray-100 hover:border-gray-300 transition-all">
                Alle löschen
              </button>
              <button 
                (click)="scrollToCta()"
                class="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-semibold text-sm shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                </svg>
                Anfragen
              </button>
            </div>
          </div>
        </div>

        <!-- CTA Section with Selected Services -->
        <div #ctaSection>
          <app-cta
            [selectedServices]="selectedServices"
            [allServices]="allServices">
          </app-cta>
        </div>
        
        <app-footer></app-footer>
      </div>
    </div>
  `,
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  freeServices: EnergyService[] = [];
  paidServices: EnergyService[] = [];
  allServices: EnergyService[] = [];
  selectedServices: string[] = [];
  scrollY: number = 0;

  constructor(private energyService: EnergyServiceService) {}

  ngOnInit(): void {
    this.loadServices();
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(): void {
    this.scrollY = window.scrollY;
  }

  private loadServices(): void {
    this.energyService.getFreeServices().subscribe(
      services => {
        this.freeServices = services;
        this.updateAllServices();
      }
    );

    this.energyService.getPaidServices().subscribe(
      services => {
        this.paidServices = services;
        this.updateAllServices();
      }
    );
  }

  private updateAllServices(): void {
    this.allServices = [...this.freeServices, ...this.paidServices];
  }

  toggleService(serviceId: string): void {
    const index = this.selectedServices.indexOf(serviceId);
    if (index > -1) {
      this.selectedServices.splice(index, 1);
    } else {
      this.selectedServices.push(serviceId);
    }
  }

  clearAllSelections(): void {
    this.selectedServices = [];
  }

  getSelectedServiceNames(): string[] {
    return this.selectedServices
      .map(serviceId => {
        const service = this.allServices.find(s => s.id === serviceId);
        return service ? service.name : '';
      })
      .filter(name => name !== '');
  }

  scrollToCta(): void {
    const ctaElement = document.querySelector('app-cta');
    if (ctaElement) {
      ctaElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}