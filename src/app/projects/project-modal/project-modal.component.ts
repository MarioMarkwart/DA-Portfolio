import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { ButtonComponent } from '../../button/button.component';
import { Project } from '../project.model';
import { LanguageService } from '../../i18n/language.service';

@Component({
  standalone: true,
  selector: 'app-project-modal',
  imports: [CommonModule, ButtonComponent],
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.scss'
})
export class ProjectModalComponent {
  lang = inject(LanguageService);

  @Input() project!: Project;
  @Input() index!: number;
  @Input() total!: number;
  @Input() projects: Project[] = [];
  @Input() techMap!: { [key: string]: string };

  @Output() close = new EventEmitter<void>();
  @Output() nextProject = new EventEmitter<number>();

  onClose() {
    this.close.emit();
  }

  next() {
    this.nextProject.emit(this.index);
  }
}
