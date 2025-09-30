// components/contact/contact.component.ts
import { Component, OnInit } from '@angular/core';
import { EnergyServiceService } from '../../services/energy-service.service';
import { ContactInfo } from '../../models/service.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="px-4 sm:px-6 lg:px-8 mb-32">
      <div class="max-w-6xl mx-auto">
        <div class="bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 shadow-xl p-12">
          <h2 class="text-3xl font-light text-gray-900 text-center mb-12">Kontakt</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10" *ngIf="contactInfo">
            <div class="text-center flex flex-col items-center">
              <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-5 shadow-sm">
                <i class="icon-users contact-icon text-blue-600"></i>
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Name</h3>
              <p class="text-gray-600">{{ contactInfo.name }}</p>
            </div>
            <div class="text-center flex flex-col items-center">
              <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-5 shadow-sm">
                <i class="icon-home contact-icon text-blue-600"></i>
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Adresse</h3>
              <p class="text-gray-600" [innerHTML]="contactInfo.address"></p>
            </div>
            <div class="text-center flex flex-col items-center">
              <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-5 shadow-sm">
                <i class="icon-phone contact-icon text-blue-600"></i>
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Telefon</h3>
              <p class="text-gray-600">{{ contactInfo.phone }}</p>
            </div>
            <div class="text-center flex flex-col items-center">
              <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-5 shadow-sm">
                <i class="icon-mail contact-icon text-blue-600"></i>
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">E-Mail</h3>
              <p class="text-gray-600">{{ contactInfo.email }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ContactComponent implements OnInit {
  contactInfo: ContactInfo | null = null;

  constructor(private energyService: EnergyServiceService) {}

  ngOnInit(): void {
    this.energyService.getContactInfo().subscribe(
      contact => this.contactInfo = contact
    );
  }
}