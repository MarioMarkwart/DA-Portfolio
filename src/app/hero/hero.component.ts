import { Component, inject } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { MarqueeComponent } from './marquee/marquee.component';
import { CONTACT } from '../shared/contact-data';
import { LanguageService } from '../i18n/language.service';

@Component({
	standalone: true,
	selector: 'app-hero',
	imports: [ButtonComponent, MarqueeComponent],
	templateUrl: './hero.component.html',
	styleUrl: './hero.component.scss',
})
export class HeroComponent {
	contact = CONTACT;
	lang = inject(LanguageService);
}
