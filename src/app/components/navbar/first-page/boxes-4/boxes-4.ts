import { Component } from '@angular/core';

@Component({
  selector: 'app-boxes-4',
  imports: [],
  templateUrl: './boxes-4.html',
  styleUrl: './boxes-4.css',
})
export class Boxes4 {
  dataforboxes: any = {
    icons: [
      '<i class="fa-solid fa-book"></i>',
      '<i class="fa-solid fa-users"></i>',
      '<i class="fa-solid fa-folder-open"></i>',
      '<i class="fa-solid fa-pen-nib"></i>',
    ],
    number: ['50+', '+10ألف', '4', '6'],
    title: ['مقالة', 'قارئ', 'تصنيفات', 'كاتب'],
  };
  numArr: string[] = ['', '', '', ''];
}
