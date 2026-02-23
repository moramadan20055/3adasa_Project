import { Component } from '@angular/core';
import { Boxes4 } from './boxes-4/boxes-4';
import { Button } from '../../../shared/components/button/button';
import { BoxesSecondSection4 } from './boxes-second-section-4/boxes-second-section-4';
import { AllWriters } from './all-writers/all-writers';
import { IAllArticles } from '../../../Modules/article.model';
import { allData } from '../../../data';

@Component({
  selector: 'app-third-page',
  imports: [Boxes4, Button, BoxesSecondSection4, AllWriters],
  templateUrl: './third-page.html',
  styleUrl: './third-page.css',
})
export class ThirdPage {
  allarticles: IAllArticles = allData;
}
