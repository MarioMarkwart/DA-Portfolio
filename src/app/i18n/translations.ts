export type Lang = 'en' | 'de';

/**
 * Alle Texte der Seite, getrennt nach Sprache.
 * Die deutsche Fassung ist als `typeof en` typisiert: Fehlt dort ein Eintrag,
 * meldet TypeScript beim Build sofort einen Fehler.
 *
 * TODO: Die mit "Platzhalter" markierten Texte stammen noch aus der Figma-Vorlage
 * und müssen durch eigene Texte ersetzt werden.
 */
const en = {
	header: {
		about: 'About me',
		skills: 'Skills',
		projects: 'Projects',
	},
	hero: {
		role: 'Frontend Developer',
		checkWork: 'Check my work',
		contact: 'Contact me',
	},
	marquee: [
		'Available for remote work',
		'Frontend Developer',
		'Based in Fischerbach',
		'Open to work',
	],
	about: {
		topic: 'Who I am',
		title: 'About me',
		// Platzhalter
		description:
			"Hey there, I'm Mario! Write some information about yourself that is IT related. Why are you passionate about coding? What is your source of inspiration for improving your programming skills?",
		location: 'Germany',
		openMinded:
			'I have experience developing web applications with Angular and TypeScript. I am always looking for new challenges and opportunities to develop my skills further.',
		problemSolving:
			'I am a creative problem solver with an analytical mindset. I love solving complex problems and finding innovative solutions.',
	},
	skills: {
		topic: 'Technologies',
		title: 'Skill Set',
		// Platzhalter
		description:
			'A short introduction of your skills. Highlight your experience of using different front-end technologies and emphasise your openness to learning and adapting to new technologies. Show how important it is for you to keep up with the rapid changes in web development.',
		buttonText: "Let's Talk",
		paragraph1: 'You need another skill?',
		paragraph2:
			'Feel free to contact me. I look forward to expanding on my previous knowledge.',
	},
	projects: {
		topic: 'Portfolio',
		title: 'Featured Projects',
		intro: 'Explore a selection of my work here - Interact with projects to see my skills in action.',
		modalAbout: 'What is this project about?',
		next: 'Next project',
		// ENTWURF: Beschreibungen bitte prüfen und an deine Umsetzung anpassen.
		descriptions: {
			join: 'Task manager inspired by the Kanban system. Create and organize tasks with drag and drop, assign contacts and set categories.',
			pokedex:
				'A Pokédex that loads its data from the PokéAPI. Browse the Pokémon, search by name and view the details of each one.',
			elPolloLoco:
				'A jump and run game in which you guide the character Pepe through the desert, collect coins and bottles, and fight chickens and the final boss.',
		} as Record<string, string>,
	},
	testimonials: {
		title: 'What my colleagues say about me',
		// Platzhalter (Texte aus der Figma-Vorlage)
		items: [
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
		],
	},
	contact: {
		topic: 'Contact me',
		title: "Let's work together",
		subtitle: 'Got a problem to solve?',
		// Platzhalter
		text: 'Encourage people to contact you and describe what role you are interested in. Show that you will add value to their projects through your work.',
		cta: "Need a Frontend developer? Let's talk!",
		nameLabel: "What's your name?",
		namePlaceholder: 'Your name goes here',
		emailLabel: "What's your email?",
		emailPlaceholder: 'youremail@email.com',
		messageLabel: 'How can I help you?',
		messagePlaceholder: "Hello Mario, I'm interested in…",
		messageError: 'Please enter a message',
		privacyBefore: "I've read the ",
		privacyLink: 'privacy policy',
		privacyAfter: ' and agree to the processing of my data as outlined.',
		send: 'Say Hello ;)',
	},
	footer: {
		role: 'Web Developer',
		location: 'Fischerbach, Germany',
		legal: 'Legal Notice',
	},
};

const de: typeof en = {
	header: {
		about: 'Über mich',
		skills: 'Skills',
		projects: 'Projekte',
	},
	hero: {
		role: 'Frontend Developer',
		checkWork: 'Meine Arbeit ansehen',
		contact: 'Kontakt',
	},
	marquee: [
		'Offen für Remote-Arbeit',
		'Frontend Developer',
		'Zuhause in Fischerbach',
		'Offen für neue Aufgaben',
	],
	about: {
		topic: 'Wer ich bin',
		title: 'Über mich',
		// Platzhalter
		description:
			'Hey, ich bin Mario! Schreibe hier etwas über dich mit IT-Bezug. Warum begeistert dich das Programmieren? Was inspiriert dich, deine Programmierkenntnisse zu verbessern?',
		location: 'Deutschland',
		openMinded:
			'Ich habe Erfahrung in der Entwicklung von Webanwendungen mit Angular und TypeScript. Ich bin immer auf der Suche nach neuen Herausforderungen und Möglichkeiten, meine Fähigkeiten weiterzuentwickeln.',
		problemSolving:
			'Ich bin ein kreativer Problemlöser mit einem analytischen Denkansatz. Ich liebe es, komplexe Probleme zu lösen und innovative Lösungen zu finden.',
	},
	skills: {
		topic: 'Technologien',
		title: 'Skill Set',
		// Platzhalter
		description:
			'Eine kurze Vorstellung deiner Skills. Hebe deine Erfahrung im Umgang mit verschiedenen Frontend-Technologien hervor und betone deine Offenheit, Neues zu lernen und dich an neue Technologien anzupassen. Zeige, wie wichtig es dir ist, mit den schnellen Veränderungen in der Webentwicklung Schritt zu halten.',
		buttonText: 'Sprich mit mir',
		paragraph1: 'Du brauchst einen anderen Skill?',
		paragraph2:
			'Melde dich gern bei mir. Ich freue mich darauf, mein bisheriges Wissen zu erweitern.',
	},
	projects: {
		topic: 'Portfolio',
		title: 'Ausgewählte Projekte',
		intro: 'Hier findest du eine Auswahl meiner Arbeiten – probiere die Projekte aus und sieh meine Skills in Aktion.',
		modalAbout: 'Worum geht es in diesem Projekt?',
		next: 'Nächstes Projekt',
		descriptions: {
			join: 'Task-Manager nach dem Kanban-Prinzip. Aufgaben per Drag and Drop anlegen und organisieren, Kontakte zuweisen und Kategorien festlegen.',
			pokedex:
				'Ein Pokédex, der seine Daten aus der PokéAPI lädt. Die Pokémon durchblättern, nach Namen suchen und Details zu jedem einzelnen ansehen.',
			elPolloLoco:
				'Ein Jump-and-Run-Spiel, in dem du die Figur Pepe durch die Wüste steuerst, Münzen und Flaschen sammelst und gegen Hühner und den Endboss kämpfst.',
		},
	},
	testimonials: {
		title: 'Was meine Kollegen über mich sagen',
		items: [
			{
				author: 'H. Janisch',
				relation: 'Teampartner',
				text: 'Mario hat sich als zuverlässiger Gruppenpartner erwiesen. Seine technischen Fähigkeiten und sein proaktives Vorgehen waren entscheidend für den Erfolg unseres Projekts.',
			},
			{
				author: 'A. Fischer',
				relation: 'Teampartner',
				text: 'Ich hatte das Glück, mit Mario in einem Gruppenprojekt an der Developer Akademie zu arbeiten, das viel Einsatz erforderte. Er blieb immer ruhig, cool und konzentriert und sorgte dafür, dass unser Team gut aufgestellt war. Er ist sehr kompetent, unkompliziert in der Zusammenarbeit, und ich würde jederzeit gern wieder mit ihm arbeiten.',
			},
			{
				author: 'T. Schulz',
				relation: 'Frontend Developer',
				text: 'Unser Projekt hat enorm von Marios effizienter Arbeitsweise profitiert.',
			},
		],
	},
	contact: {
		topic: 'Kontakt',
		title: 'Lass uns zusammenarbeiten',
		subtitle: 'Hast du ein Problem zu lösen?',
		text: 'Ermutige die Leute, dich zu kontaktieren und zu beschreiben, welche Rolle sie interessiert. Zeige, dass du ihre Projekte mit deiner Arbeit voranbringst.',
		cta: 'Du suchst einen Frontend-Entwickler? Lass uns reden!',
		nameLabel: 'Wie heißt du?',
		namePlaceholder: 'Dein Name',
		emailLabel: 'Wie lautet deine E-Mail?',
		emailPlaceholder: 'deine@email.de',
		messageLabel: 'Wie kann ich dir helfen?',
		messagePlaceholder: 'Hallo Mario, ich interessiere mich für…',
		messageError: 'Bitte gib eine Nachricht ein',
		privacyBefore: 'Ich habe die ',
		privacyLink: 'Datenschutzerklärung',
		privacyAfter:
			' gelesen und stimme der Verarbeitung meiner Daten wie beschrieben zu.',
		send: 'Sag Hallo ;)',
	},
	footer: {
		role: 'Webentwickler',
		location: 'Fischerbach, Deutschland',
		legal: 'Impressum',
	},
};

export const TRANSLATIONS: Record<Lang, typeof en> = { en, de };
