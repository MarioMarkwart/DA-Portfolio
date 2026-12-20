import { Injectable, computed, effect, signal } from '@angular/core';
import { Lang, TRANSLATIONS } from './translations';

@Injectable({ providedIn: 'root' })
export class LanguageService {
	/** Aktive Sprache. Startwert kommt aus der Browser-Sprache. */
	readonly lang = signal<Lang>(this.detectBrowserLang());

	/** Alle Texte der aktiven Sprache – ändert sich automatisch mit `lang`. */
	readonly t = computed(() => TRANSLATIONS[this.lang()]);

	constructor() {
		// hält das lang-Attribut im <html>-Tag passend (wichtig für Screenreader und Suchmaschinen)
		effect(() => {
			document.documentElement.lang = this.lang();
		});
	}

	toggle() {
		this.lang.update((current) => (current === 'en' ? 'de' : 'en'));
	}

	set(lang: Lang) {
		this.lang.set(lang);
	}

	/** Deutsch, wenn der Browser auf Deutsch eingestellt ist (de, de-DE, de-AT …), sonst Englisch. */
	private detectBrowserLang(): Lang {
		const browserLang = navigator.languages?.[0] ?? navigator.language ?? '';
		return browserLang.toLowerCase().startsWith('de') ? 'de' : 'en';
	}
}
