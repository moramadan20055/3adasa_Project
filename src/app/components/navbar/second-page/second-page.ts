import { Component, Input, input } from '@angular/core';
import { Button } from '../../../shared/components/button/button';
import { VerTemplate } from './ver-template/ver-template';
import { IAllArticles } from '../../../Modules/article.model';
import { allData } from '../../../data';
import { AllCategorise } from './components/all-categorise/all-categorise';
import { FirstCategory } from './components/first-category/first-category';
import { SecondCategory } from './components/second-category/second-category';
import { ThirdCategory } from './components/third-category/third-category';
import { ForthCategory } from './components/forth-category/forth-category';
import { FifthCategory } from './components/fifth-category/fifth-category';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-second-page',
  imports: [Button, RouterOutlet, RouterLink, RouterLink, RouterLinkActive],
  templateUrl: './second-page.html',
  styleUrl: './second-page.css',
})
export class SecondPage {
  data: IAllArticles = allData;
}
