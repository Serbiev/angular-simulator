import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { INavLink } from '../interfaces/INavLink';
import { FormsModule } from '@angular/forms';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-header',
  imports: [
    DatePipe,
    RouterLink,
    RouterLinkActive,
    FormsModule,
    ToggleSwitch,
    AsyncPipe,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnDestroy {

  companyName: string = 'Румтибет';
  currentDate: Date = new Date();
  count: number = 0;
  isTimerShown: boolean = true;

  private timerId: ReturnType<typeof setInterval> | null = null;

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

  themeService = inject(ThemeService);
  themeState$ = this.themeService.themeState$;

  constructor() {
    this.startTimer();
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
