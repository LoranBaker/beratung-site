// components/footer/footer.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <div class="px-4 sm:px-6 lg:px-8 pb-20">
      <div class="max-w-6xl mx-auto">
        <div class="bg-white/50 backdrop-blur-xl rounded-2xl border border-white/60 p-8">
          <div class="text-center text-gray-600 text-sm space-y-3 leading-relaxed">
            <p><strong>*</strong> für Handwerkerangebote Muster-LV mit aufschreibender Bedingung</p>
            <p><strong>**</strong> nach DIN EN 12831</p>
            <p><strong>***</strong> Fachplanung/Bauleitung: BEG EM 50 % Zuschuss bei Gebäudehülle, Anlagentechnik, Heizungsoptimierung - bei Heizungstechnik nur im Maßnahme gefördert, BEG WG (KfW) 50% Tilgungszuschuss; ab > 10 WE nach Absprache</p>
            <p><strong>****</strong> Voraussetzung bei Heizungsaustausch (mit iSFP-Fahrplan 150 €, ohne 200 €)</p>
            <p class="text-xs pt-4 border-t border-gray-200">
              * bei einer zusätzlichen Sanierung im Rahmen des BEG-Programms mit uns als Partner (Kosten verrechenbar bei späterer Buchung), ansonsten gilt Kosten vor Förderung & Zuschuss
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class FooterComponent {}