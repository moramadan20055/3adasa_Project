import { Component } from '@angular/core';
import { IAllArticles } from '../../../../../Modules/article.model';
import { allData } from '../../../../../data';
import { VerTemplate } from "../../ver-template/ver-template";

@Component({
  selector: 'app-forth-category',
  imports: [VerTemplate],
  templateUrl: './forth-category.html',
  styleUrl: './forth-category.css',
})
export class ForthCategory {
  data: IAllArticles = allData;
  filteredData = this.data.posts.filter((el) => {
    return el.category == 'تقنيات';
  });
}
