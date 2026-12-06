import { Component } from '@angular/core';
import { IFooterLink } from '../interfaces/IFooterLink';
import { ITravelLink } from '../interfaces/ITravelLink';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { faTelegram, faVk, faPinterest, faSkype } from '@fortawesome/free-brands-svg-icons';


@Component({
  selector: 'app-footer',
  imports: [FontAwesomeModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {

  faChevronRight: IconDefinition = faChevronRight;
  faTelegram: IconDefinition = faTelegram;
  faVk: IconDefinition = faVk;
  faPinterest: IconDefinition = faPinterest;
  faSkype: IconDefinition = faSkype;

  footerLinks: IFooterLink[] = [
    {
      id: 1,
      text: 'Прогулки в горы летом',
      link: '#'
    },
    {
      id: 2,
      text: 'Зимние походы в горы',
      link: '#'
    },
    {
      id: 3,
      text: 'Посещение сооружений в горах',
      link: '#'
    },
    {
      id: 4,
      text: 'Экстремальные виды туризма',
      link: '#'
    },
    {
      id: 5,
      text: 'Походы в джунглях Амазонии',
      link: '#'
    },
    {
      id: 6,
      text: 'Поездка в Африку',
      link: '#'
    },
  ];

  travelLinks: ITravelLink[] = [
    {
      id: 1,
      text: 'Как собрать в долгий поход?',
      link: '#'
    },
    {
      id: 2,
      text: 'Жизненно важные предметы для похода',
      link: '#'
    },
    {
      id: 3,
      text: 'Медицинская страховка, гарантии безопасности',
      link: '#'
    },
    {
      id: 4,
      text: 'Если вы врач - загляните сюда',
      link: '#'
    },
  ];

}
