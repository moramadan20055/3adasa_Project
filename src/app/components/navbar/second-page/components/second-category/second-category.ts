import { Component } from '@angular/core';
import { IAllArticles } from '../../../../../Modules/article.model';
import { allData } from '../../../../../data';
import { VerTemplate } from "../../ver-template/ver-template";

@Component({
  selector: 'app-second-category',
  imports: [VerTemplate],
  templateUrl: './second-category.html',
  styleUrl: './second-category.css',
})
export class SecondCategory {
  data: IAllArticles = allData;
  filteredData = this.data.posts.filter((el) => {
    return el.category == 'بورتريه';
  });
}
