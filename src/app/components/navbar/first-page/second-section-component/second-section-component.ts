import { Component, Input } from '@angular/core';
import { Button } from '../../../../shared/components/button/button';
import { Post } from '../../../../Modules/article.model';

@Component({
  selector: 'app-second-section-component',
  imports: [Button],
  templateUrl: './second-section-component.html',
  styleUrl: './second-section-component.css',
})
export class SecondSectionComponent {
  @Input() data!: Post[];
}
