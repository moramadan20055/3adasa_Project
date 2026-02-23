import { Component, Input } from '@angular/core';
import { Post } from '../../../../Modules/article.model';

@Component({
  selector: 'app-ver-template',
  imports: [],
  templateUrl: './ver-template.html',
  styleUrl: './ver-template.css',
})
export class VerTemplate {
  @Input() dataFromParent!: Post[];
}
