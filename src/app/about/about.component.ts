import { Component, inject } from '@angular/core';
import { InfoboxComponent } from '../shared/infobox/infobox.component';
import { LanguageService } from '../i18n/language.service';

@Component({
	standalone: true,
	selector: 'app-about',
	imports: [InfoboxComponent],
	templateUrl: './about.component.html',
	styleUrl: './about.component.scss',
})
export class AboutComponent {
	lang = inject(LanguageService);
}
