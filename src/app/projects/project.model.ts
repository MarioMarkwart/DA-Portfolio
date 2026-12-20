export interface Project {
	/** Schlüssel für die übersetzte Beschreibung in i18n/translations.ts */
	id: string;
	name: string;
	technologies: string[];
	image: string;
	url: { [key: string]: string };
}
