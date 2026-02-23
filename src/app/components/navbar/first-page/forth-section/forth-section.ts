import { Component, Input, input } from '@angular/core';
import { Post } from '../../../../Modules/article.model';

@Component({
  selector: 'app-forth-section',
  imports: [],
  templateUrl: './forth-section.html',
  styleUrl: './forth-section.css',
})
export class ForthSection {
  @Input() dataFromParent!: Post[];

}
