import { Component } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { MarqueeComponent } from './marquee/marquee.component';
import { CONTACT } from '../shared/contact-data';

@Component({
	standalone: true,
	selector: 'app-hero',
	imports: [ButtonComponent, MarqueeComponent],
	templateUrl: './hero.component.html',
	styleUrl: './hero.component.scss',
})
export class HeroComponent {
	contact = CONTACT;
}
