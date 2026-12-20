import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  currentLang: 'de' | 'en' = 'en';

  // Das kleine Wörterbuch für die Übersetzungen
  translations = {
    de: {
      about: 'Über mich',
      skills: 'Skills',
      projects: 'Projekte'
    },
    en: {
      about: 'About me',
      skills: 'Skills',
      projects: 'Projects'
    }
  };

  toggleLanguage() {
    this.currentLang = this.currentLang === 'de' ? 'en' : 'de';
    console.log('Sprache gewechselt zu:', this.currentLang);
  }
}