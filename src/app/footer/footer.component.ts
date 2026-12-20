import { Component, inject } from '@angular/core';
import { CONTACT } from '../shared/contact-data';
import { LanguageService } from '../i18n/language.service';

@Component({
	standalone: true,
	selector: 'app-footer',
	imports: [],
	templateUrl: './footer.component.html',
	styleUrl: './footer.component.scss',
})
export class FooterComponent {
	contact = CONTACT;
	lang = inject(LanguageService);
}
