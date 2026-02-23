import { Component, Input } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Post } from '../../../../Modules/article.model';

@Component({
  selector: 'app-all-writers',
  imports: [RouterLink],
  templateUrl: './all-writers.html',
  styleUrl: './all-writers.css',
})
export class AllWriters {
  @Input() writers!: Post[];
}
