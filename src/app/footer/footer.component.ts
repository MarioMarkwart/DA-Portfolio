import { Component } from '@angular/core';
import { CONTACT } from '../shared/contact-data';

@Component({
	standalone: true,
	selector: 'app-footer',
	imports: [],
	templateUrl: './footer.component.html',
	styleUrl: './footer.component.scss',
})
export class FooterComponent {
	contact = CONTACT;
}
