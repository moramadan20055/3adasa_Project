import { allData } from './../../../../../data';
import { Component } from '@angular/core';
import { IAllArticles } from '../../../../../Modules/article.model';
import { VerTemplate } from "../../ver-template/ver-template";

@Component({
  selector: 'app-first-category',
  imports: [VerTemplate],
  templateUrl: './first-category.html',
  styleUrl: './first-category.css',
})
export class FirstCategory {
  data: IAllArticles = allData;
  filteredData = this.data.posts.filter((el) => {
    return el.category == 'إضاءة';
  });
}
