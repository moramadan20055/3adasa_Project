import { IAllArticles } from './../../../Modules/article.model';
import { Component, OnInit } from '@angular/core';
import { Button } from '../../../shared/components/button/button';
import { Boxes4 } from './boxes-4/boxes-4';
import { RouterLink } from '@angular/router';
import { SecondSectionComponent } from './second-section-component/second-section-component';
import { allData } from '../../../data';
import { ThirdSection } from "./third-section/third-section";
import { ForthSection } from "./forth-section/forth-section";

@Component({
  selector: 'app-first-page',
  imports: [Button, Boxes4, RouterLink, SecondSectionComponent, ThirdSection, ForthSection],
  templateUrl: './first-page.html',
  styleUrl: './first-page.css',
})
export class FirstPage {
  allarticles: IAllArticles = allData;

  childData = this.allarticles.posts.filter(function (artic) {
    return artic.selected == true;
  });

  forthSectionData = this.allarticles.posts.slice(3,6)
}
