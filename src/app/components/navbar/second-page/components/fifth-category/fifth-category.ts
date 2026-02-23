import { Component } from '@angular/core';
import { IAllArticles } from '../../../../../Modules/article.model';
import { allData } from '../../../../../data';
import { VerTemplate } from "../../ver-template/ver-template";

@Component({
  selector: 'app-fifth-category',
  imports: [VerTemplate],
  templateUrl: './fifth-category.html',
  styleUrl: './fifth-category.css',
})
export class FifthCategory {
  data: IAllArticles = allData;
  filteredData = this.data.posts.filter((el) => {
    return el.category == 'معدات';
  });
}
