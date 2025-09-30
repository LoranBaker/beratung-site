// components/cta/cta.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnergyService } from '../../models/service.model';
import emailjs from '@emailjs/browser';

interface ContactForm {
  vorname: string;
  nachname: string;
  email: string;
  telefon: string;
  adresse: string;
  selectedServices: string[];
}

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="px-4 sm:px-6 lg:px-8 mb-32">
      <div class="max-w-4xl mx-auto">
        <div class="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-16 text-center text-white relative overflow-hidden">
          <div class="absolute inset-0 bg-black/10"></div>
          <div class="relative z-10">
            <h2 class="text-4xl md:text-5xl font-light mb-6">
              Bereit für Ihre Energieberatung?
            </h2>
            <p class="text-xl opacity-90 mb-10 max-w-2xl mx-auto font-light">
              Kontaktieren Sie uns für eine individuelle Beratung und profitieren Sie von unserer langjährigen Expertise in der Energieoptimierung.
            </p>
            <button 
              (click)="openModal()"
              class="group bg-white text-blue-600 px-10 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition-all duration-300 inline-flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105">
              Jetzt Beratung anfragen
              <i class="icon-arrow-right w-5 h-5 group-hover:translate-x-1 transition-transform"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div 
      *ngIf="isModalOpen" 
      class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      (click)="closeModal($event)">
      
      <div class="bg-white rounded-3xl max-w-2xl w-full p-10 relative shadow-2xl transform transition-all" (click)="$event.stopPropagation()">
        <!-- Close Button -->
        <button 
          (click)="closeModal()"
          class="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <!-- Modal Header -->
        <div class="mb-10 text-center">
          <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <h3 class="text-3xl font-bold text-gray-900 mb-3">Beratung anfragen</h3>
          <p class="text-gray-600 text-lg">Füllen Sie das Formular aus und wir melden uns bei Ihnen.</p>
          
          <!-- Selected Services Display -->
          <div *ngIf="selectedServices.length > 0" class="mt-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
            <h4 class="text-sm font-semibold text-blue-900 mb-3">Ausgewählte Dienstleistungen:</h4>
            <div class="flex flex-wrap gap-2 justify-center">
              <span *ngFor="let serviceName of getSelectedServiceNames()" 
                    class="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
                {{ serviceName }}
              </span>
            </div>
          </div>
        </div>

        <!-- Form -->
        <form (ngSubmit)="onSubmit()" #contactForm="ngForm">
          <div class="space-y-6">
            <!-- Name Row -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="vorname" class="block text-sm font-semibold text-gray-700 mb-3">
                  Vorname *
                </label>
                <input
                  type="text"
                  id="vorname"
                  name="vorname"
                  [(ngModel)]="formData.vorname"
                  required
                  class="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 bg-gray-50 focus:bg-white"
                  placeholder="Max">
              </div>
              
              <div>
                <label for="nachname" class="block text-sm font-semibold text-gray-700 mb-3">
                  Nachname *
                </label>
                <input
                  type="text"
                  id="nachname"
                  name="nachname"
                  [(ngModel)]="formData.nachname"
                  required
                  class="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 bg-gray-50 focus:bg-white"
                  placeholder="Mustermann">
              </div>
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-semibold text-gray-700 mb-3">
                E-Mail-Adresse *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                [(ngModel)]="formData.email"
                required
                class="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 bg-gray-50 focus:bg-white"
                placeholder="max.mustermann@example.com">
            </div>

            <!-- Phone -->
            <div>
              <label for="telefon" class="block text-sm font-semibold text-gray-700 mb-3">
                Telefonnummer
              </label>
              <input
                type="tel"
                id="telefon"
                name="telefon"
                [(ngModel)]="formData.telefon"
                class="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 bg-gray-50 focus:bg-white"
                placeholder="+49 123 456789">
            </div>

            <!-- Address -->
            <div>
              <label for="adresse" class="block text-sm font-semibold text-gray-700 mb-3">
                Adresse
              </label>
              <textarea
                id="adresse"
                name="adresse"
                [(ngModel)]="formData.adresse"
                rows="4"
                class="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-gray-900 bg-gray-50 focus:bg-white"
                placeholder="Straße, PLZ Ort">
              </textarea>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="mt-10 flex gap-4">
            <button
              type="button"
              (click)="closeModal()"
              class="flex-1 px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all font-semibold text-lg">
              Abbrechen
            </button>
            <button
              type="submit"
              [disabled]="!contactForm.valid || isSubmitting"
              class="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
              <span *ngIf="!isSubmitting" class="flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                </svg>
                Anfrage senden
              </span>
              <span *ngIf="isSubmitting" class="flex items-center justify-center gap-3">
                <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 0 1 4 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Wird gesendet...
              </span>
            </button>
          </div>
        </form>

        <!-- Success Message -->
        <div *ngIf="showSuccess" class="absolute inset-0 bg-white rounded-3xl flex items-center justify-center">
          <div class="text-center p-8">
            <div class="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h4 class="text-2xl font-bold text-gray-900 mb-3">Vielen Dank!</h4>
            <p class="text-gray-600 mb-8 text-lg">Ihre Anfrage wurde erfolgreich gesendet. Wir melden uns bald bei Ihnen.</p>
            <button
              (click)="closeModal()"
              class="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-semibold shadow-lg">
              Schließen
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CtaComponent {
  @Input() selectedServices: string[] = [];
  @Input() allServices: EnergyService[] = [];
  
  isModalOpen = false;
  isSubmitting = false;
  showSuccess = false;

  // EmailJS Configuration - Replace with your actual values from EmailJS dashboard
  private readonly EMAIL_SERVICE_ID = 'YOUR_SERVICE_ID';        // From "Email Services" 
  private readonly EMAIL_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';      // From "Email Templates"
  private readonly EMAIL_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';        // From "Account" → "General"

  formData: ContactForm = {
    vorname: '',
    nachname: '',
    email: '',
    telefon: '',
    adresse: '',
    selectedServices: []
  };

  openModal(): void {
    this.isModalOpen = true;
    // Copy selected services to form data
    this.formData.selectedServices = [...this.selectedServices];
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  }

  closeModal(event?: Event): void {
    if (event && event.target !== event.currentTarget) {
      return;
    }
    
    this.isModalOpen = false;
    this.showSuccess = false;
    this.resetForm();
    // Restore body scroll
    document.body.style.overflow = 'auto';
  }

  onSubmit(): void {
    if (this.isSubmitting) return;
    
    this.isSubmitting = true;
    
    // Only send essential data - service names and final prices only
    const templateParams = {
      from_name: `${this.formData.vorname} ${this.formData.nachname}`,
      from_email: this.formData.email,
      phone: this.formData.telefon || 'Nicht angegeben',
      address: this.formData.adresse || 'Nicht angegeben',
      service_details: this.generateSimpleServiceDetailsText(),
      services_count: this.selectedServices.length.toString(),
      timestamp: new Date().toLocaleString('de-DE')
    };
    
    console.log('Sending email with params:', templateParams);
    
    emailjs.send(
      this.EMAIL_SERVICE_ID,
      this.EMAIL_TEMPLATE_ID,
      templateParams,
      this.EMAIL_PUBLIC_KEY
    ).then(
      (response) => {
        console.log('Email sent successfully:', response);
        this.isSubmitting = false;
        this.showSuccess = true;
        
        setTimeout(() => {
          this.closeModal();
        }, 3000);
      },
      (error) => {
        console.error('EmailJS Error Details:', error);
        this.isSubmitting = false;
        
        let errorMessage = 'Es gab einen Fehler beim Senden der Anfrage.';
        if (error.status === 400) {
          errorMessage = 'Ungültige Anfrage. Bitte überprüfen Sie Ihre Eingaben.';
        } else if (error.status === 401) {
          errorMessage = 'Authentifizierungsfehler. Bitte kontaktieren Sie den Support.';
        } else if (error.status === 402) {
          errorMessage = 'E-Mail-Service temporär nicht verfügbar.';
        } else if (error.status === 404) {
          errorMessage = 'E-Mail-Template nicht gefunden.';
        }
        
        alert(`${errorMessage}\n\nFehlerdetails: ${error.text || 'Unbekannter Fehler'}\n\nBitte versuchen Sie es später erneut oder kontaktieren Sie uns direkt.`);
      }
    );
  }

  private resetForm(): void {
    this.formData = {
      vorname: '',
      nachname: '',
      email: '',
      telefon: '',
      adresse: '',
      selectedServices: []
    };
    this.isSubmitting = false;
  }

  getSelectedServiceNames(): string[] {
    return this.selectedServices
      .map(serviceId => {
        const service = this.allServices.find(s => s.id === serviceId);
        return service ? service.name : '';
      })
      .filter(name => name !== '');
  }

  getSelectedServiceDetails(): any[] {
    return this.selectedServices
      .map(serviceId => {
        const service = this.allServices.find(s => s.id === serviceId);
        if (service) {
          return {
            id: service.id,
            name: service.name,
            originalCost: service.originalCost,
            subsidy: service.subsidy,
            finalPrice: service.finalPrice,
            description: service.description || '',
            icon: service.icon,
            isFree: this.isFreeService(service.id)
          };
        }
        return null;
      })
      .filter(service => service !== null);
  }

  private isFreeService(serviceId: string): boolean {
    const freeServiceIds = [
      'financing-consultation',
      'craftsman-quotes', 
      'building-insurance',
      'performance-agreement'
    ];
    return freeServiceIds.includes(serviceId);
  }

  calculateEstimatedTotal(): string {
    const selectedDetails = this.getSelectedServiceDetails();
    if (selectedDetails.length === 0) return 'Nach Beratung';
    
    // For estimation, we'll try to extract numeric values from finalPrice
    let total = 0;
    let hasNumericPrices = false;
    
    selectedDetails.forEach(service => {
      const priceMatch = service.finalPrice.match(/(\d+(?:\.\d+)?)/);
      if (priceMatch) {
        total += parseFloat(priceMatch[1]);
        hasNumericPrices = true;
      }
    });
    
    return hasNumericPrices ? `ca. ${total.toLocaleString('de-DE')} €` : 'Nach Beratung';
  }

  generateSimpleServiceDetailsText(): string {
    const selectedDetails = this.getSelectedServiceDetails();
    
    if (selectedDetails.length === 0) {
      return 'Keine spezifischen Dienstleistungen ausgewählt';
    }
    
    let detailsText = '';
    const freeServices = selectedDetails.filter(s => s.isFree);
    const paidServices = selectedDetails.filter(s => !s.isFree);
    
    if (freeServices.length > 0) {
      detailsText += '--- KOSTENFREIE SERVICES ---\n';
      freeServices.forEach(service => {
        detailsText += `${service.name}: ${service.finalPrice}\n`;
      });
    }
    
    if (paidServices.length > 0) {
      detailsText += '\n--- KOSTENPFLICHTIGE SERVICES ---\n';
      paidServices.forEach(service => {
        detailsText += `${service.name}: ${service.finalPrice}\n`;
      });
    }
    
    return detailsText;
  }
}