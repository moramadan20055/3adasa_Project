import { IAllArticles, Post } from '../../../../../Modules/article.model';
import { allData } from './../../../../../data';
import { Component } from '@angular/core';
import { VerTemplate } from '../../ver-template/ver-template';

@Component({
  selector: 'app-all-categorise',
  imports: [VerTemplate],
  templateUrl: './all-categorise.html',
  styleUrl: './all-categorise.css',
})
export class AllCategorise {
  data: IAllArticles = allData;
}
