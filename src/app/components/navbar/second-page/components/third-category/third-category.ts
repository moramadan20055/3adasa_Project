import { Component } from '@angular/core';
import { IAllArticles } from '../../../../../Modules/article.model';
import { allData } from '../../../../../data';
import { VerTemplate } from "../../ver-template/ver-template";

@Component({
  selector: 'app-third-category',
  imports: [VerTemplate],
  templateUrl: './third-category.html',
  styleUrl: './third-category.css',
})
export class ThirdCategory {
    data: IAllArticles = allData;
    filteredData = this.data.posts.filter((el) => {
      return el.category == 'مناظر طبيعية';
    });

}
