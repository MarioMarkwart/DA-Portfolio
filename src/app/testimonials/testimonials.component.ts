import { Component } from '@angular/core';
import { SingleFeedbackComponent } from './single-feedback/single-feedback.component';

@Component({
	standalone: true,
	selector: 'app-testimonials',
	imports: [SingleFeedbackComponent],
	templateUrl: './testimonials.component.html',
	styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent {
	activeIndex = 0;

	/** Position jeder Karte relativ zur aktiven: -1 = links, 0 = Mitte, 1 = rechts */
	offsets: number[] = [];

	/** true = Karte springt gerade auf die andere Seite (ohne Slide-Animation) */
	jumping: boolean[] = [];

	testimonials = [
		{
			author: 'H. Janisch',
			relation: 'Team Partner',
			text: 'Mario has proven to be a reliable group partner. His technical skills and proactive approach were crucial to the success of our project.',
		},
		{
			author: 'A. Fischer',
			relation: 'Team Partner',
			text: "I had the good fortune of working with Mario in a group project at the Developer Akademie that involved a lot of effort. He always stayed calm, cool, and focused, and made sure our team was set up for success. He's super knowledgeable, easy to work with, and I'd happily work with him again given the chance.",
		},
		{
			author: 'T. Schulz',
			relation: 'Frontend Developer',
			text: 'Our project benefited enormously from Mario’s efficient way of working.',
		},
	];

	constructor() {
		this.offsets = this.calcOffsets();
		this.jumping = this.testimonials.map(() => false);
	}

	prev() {
		this.setActive(this.activeIndex - 1);
	}

	next() {
		this.setActive(this.activeIndex + 1);
	}

	goTo(index: number) {
		if (index !== this.activeIndex) this.setActive(index);
	}

	/**
	 * Abstand jeder Karte zur aktiven Karte im Kreis (Modulo).
	 * So ist links vom ersten immer das letzte und rechts vom letzten immer das erste.
	 */
	private calcOffsets(): number[] {
		const n = this.testimonials.length;
		return this.testimonials.map((_, i) => {
			let diff = (i - this.activeIndex + n) % n;
			if (diff > n / 2) diff -= n;
			return diff;
		});
	}

	private setActive(index: number) {
		const n = this.testimonials.length;
		this.activeIndex = (index + n) % n;

		const newOffsets = this.calcOffsets();
		// Karten, die von einer Seite auf die andere wechseln, nicht quer über den Bildschirm gleiten lassen
		this.jumping = newOffsets.map(
			(offset, i) => Math.abs(offset - this.offsets[i]) > 1,
		);
		this.offsets = newOffsets;

		// danach Animation wieder aktivieren (die gesprungene Karte blendet dann ein)
		setTimeout(() => (this.jumping = this.jumping.map(() => false)), 50);
	}
}
