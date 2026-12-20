import { Component, inject } from '@angular/core';
import { LanguageService } from '../../i18n/language.service';

@Component({
	standalone: true,
	selector: 'app-marquee',
	imports: [],
	templateUrl: './marquee.component.html',
	styleUrl: './marquee.component.scss',
})
export class MarqueeComponent {
	private lang = inject(LanguageService);

	get marqueeList(): string[] {
		return this.lang.t().marquee;
	}
}
