import { Component, inject } from '@angular/core';
import { LanguageService } from '../i18n/language.service';

@Component({
	standalone: true,
	selector: 'app-header',
	imports: [],
	templateUrl: './header.component.html',
	styleUrl: './header.component.scss',
})
export class HeaderComponent {
	lang = inject(LanguageService);
}
