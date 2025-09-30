// services/energy-service.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { EnergyService, ContactInfo } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class EnergyServiceService {

  private contactInfo: ContactInfo = {
    name: 'Veljko Kovacevic',
    address: 'Am Hermannsberg 19\n65201 Wiesbaden',
    phone: '0162-1394500',
    email: 'v.richling@yahoo.de'
  };

  private freeServices: EnergyService[] = [
    {
      id: 'financing-consultation',
      name: 'Finanzierungsberatung & Begleitung',
      originalCost: '400 €',
      subsidy: '0 €',
      finalPrice: '400 €',
      icon: 'calculator',
      highlight: true
    },
    {
      id: 'craftsman-quotes',
      name: '3 Handwerkerangebote',
      description: '(auch nur für Einzelm.)',
      originalCost: '100 €',
      subsidy: '0 €',
      finalPrice: '100 €',
      icon: 'wrench'
    },
    {
      id: 'building-insurance',
      name: 'Gebäudeversicherung',
      originalCost: '0 €',
      subsidy: '0 €',
      finalPrice: '0 €',
      icon: 'home'
    },
    {
      id: 'performance-agreement',
      name: 'Leistungsvereinbarung *',
      originalCost: '200 €',
      subsidy: '0 €',
      finalPrice: '200 €',
  icon: 'agreement'
    }
  ];

  private paidServices: EnergyService[] = [
    {
      id: 'energy-consultation',
      name: 'Energieberatung (ISFP-Fahrplan)',
      description: 'Optimierung der Energieeffizienzklasse',
      originalCost: '1.800 € EFH/ZFH',
      subsidy: '650 € EFH/ZFH',
      finalPrice: '1.150 €',
      icon: 'zap',
      featured: true
    },
    {
      id: 'heating-calculation',
      name: 'Heizlastberechnung (DIN 12831) **',
      description: 'Energiebedarfsausweis',
      originalCost: '250 € (<200m²), 500 € (>200m²)',
      subsidy: '0 €',
      finalPrice: '250 € <200m²; 500 € >200m²',
      icon: 'trending-up'
    },
        {
      id: 'heating-calculations-multi',
      name: 'Heizlastberechnung',
      originalCost: '2.500 € (3 WE), > 3 WE nach Absprache',
      subsidy: '-850 € MFH',
      finalPrice: '1.650 €',
  icon: 'trending-up',
    },
    {
      id: 'energy-certificate',
      name: 'Energiebedarfsausweis',
      originalCost: '250 € EFH/ZFH, 500 € MFH (max. 3 WE), 50 € n. Absprache',
      subsidy: '0 €',
      finalPrice: '€ 250 EFH/ZFH; €500 MFH',
  icon: 'bar-chart-3',
    },
    {
      id: 'subsidy-consultation',
      name: 'Fördermittelberatung',
      originalCost: '400 €',
      subsidy: '0 €',
      finalPrice: '400 €',
      icon: 'calculator'
    },
    {
      id: 'thermography',
      name: 'Thermografie (mit Drohne)',
      originalCost: '500 EFH/ZFH- 2000 € MFH (max 10 Einheiten)',
      subsidy: '250€ EFH-1000€ MFH',
      finalPrice: '250€ EFH-1000€ MFH',
      icon: 'zap'
    },
    {
      id: 'funding-applications',
      name: 'Förderanträge',
      originalCost: '300 €',
      subsidy: '0 €',
      finalPrice: '300 €',
      icon: 'bar-chart-3'
    },
    {
      id: 'construction-planning-bafa',
      name: 'Fachplanung/Baubegleitung BAFA***',
      originalCost: '5.600 € EFH/ZFH',
      subsidy: '2.500 €',
      finalPrice: '2.500 €',
      icon: 'settings'
    },
    {
      id: 'construction-planning-kfw',
      name: 'Fachplanung /Baubegleitung KfW***',
      originalCost: '10.000 € EFH/ZFH',
      subsidy: '5.000 €',
      finalPrice: '5.000 €',
      icon: 'settings'
    },
    {
      id: 'hydraulic-comparison',
      name: 'Hydraulischer Abgleich****',
      originalCost: '1.000 €',
      subsidy: '200 €',
      finalPrice: '800 €',
      icon: 'droplets'
    },
    {
      id: 'heat-pump-replacement',
      name: 'Austausch Heizkreispumpe****',
      originalCost: '1.000 €',
      subsidy: '200 €',
      finalPrice: '800 €',
      icon: 'droplets'
    },
    {
      id: 'rental-management',
      name: 'Mietmanagement',
      originalCost: '1 Nettokaltmiete',
      subsidy: '0 €',
      finalPrice: '1 Nettokaltmiete',
      icon: 'users'
    },
    {
      id: 'project-construction',
      name: 'Projekt- & Baumanagement',
      originalCost: '2,5 % vom Volumen, > 3 Einheiten n. Absprache',
      subsidy: '0 €',
      finalPrice: '2,5 % vom Vol.',
      icon: 'settings'
    },
    {
      id: 'broker-sales',
      name: 'Makler & Verkaufsmanagement',
      originalCost: '3,0 % vom Verkaufspreis',
      subsidy: '0 €',
      finalPrice: '3 % vom VP.',
      icon: 'bar-chart-3'
    }
  ];

  getFreeServices(): Observable<EnergyService[]> {
    return of(this.freeServices);
  }

  getPaidServices(): Observable<EnergyService[]> {
    return of(this.paidServices);
  }

  getContactInfo(): Observable<ContactInfo> {
    return of(this.contactInfo);
  }

  getAllServices(): Observable<EnergyService[]> {
    return of([...this.freeServices, ...this.paidServices]);
  }
}