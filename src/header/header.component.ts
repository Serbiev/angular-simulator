import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { INavLink } from '../interfaces/INavLink';
import { FormsModule } from '@angular/forms';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { ThemeService, ThemeState } from '../services/theme.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSun, faMoon, IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { SelectButtonChangeEvent, SelectButtonModule } from 'primeng/selectbutton';
import { IThemeOption } from '../interfaces/IThemeOption';
import { Theme } from '../enums/Theme';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [
    DatePipe,
    RouterLink,
    RouterLinkActive,
    FormsModule,
    ToggleSwitch,
    AsyncPipe,
    FontAwesomeModule,
    SelectButtonModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnDestroy {

  companyName: string = 'Румтибет';
  currentDate: Date = new Date();
  count: number = 0;
  isTimerShown: boolean = true;

  faSun: IconDefinition = faSun;
  faMoon: IconDefinition = faMoon;

  themeService: ThemeService = inject(ThemeService);
  themeState$: Observable<ThemeState> = this.themeService.themeState$;

  private timerId: ReturnType<typeof setInterval> | null = null;

  themeOptions: IThemeOption[] = [
    { label: 'Aura', value: Theme.AURA },
    { label: 'Lara', value: Theme.LARA },
    { label: 'Nora', value: Theme.NORA },
  ];

  navLink: INavLink[] = [
    {
      id: 1,
      text: 'Главная',
      path: '/'
    },
    {
      id: 2,
      text: 'Пользователи',
      path: '/users',
    },
  ];

  constructor() {
    this.startTimer();
  }

  onChangeTheme(event: SelectButtonChangeEvent): void {
    this.themeService.setTheme(event.value);
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  increment(): void {
    this.count++;
  }

  decrement(): void {
    if (this.count > 0) {
      this.count--;
    }
  }

  toggleWidget(): void {
    this.isTimerShown = !this.isTimerShown;
  }

  private startTimer(): void {
    this.timerId = setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  private stopTimer(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
    }
  }

}