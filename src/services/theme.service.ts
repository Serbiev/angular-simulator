import { DOCUMENT, Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { PrimeNG } from 'primeng/config';
import { Theme } from '../enums/Theme';
import { ColorMode } from '../enums/ColorMode';
import { StorageService } from './storage.service';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';

export interface ThemeState {
  theme: Theme;
  colorMode: ColorMode;
}

const THEME_STATE_STORAGE_KEY: string = 'theme-state';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private defaultThemeState: ThemeState = {
    theme: Theme.AURA,
    colorMode: ColorMode.LIGHT,
  };

  private themePresets: Record<Theme, typeof Aura> = {
    [Theme.AURA]: Aura,
    [Theme.LARA]: Lara,
    [Theme.NORA]: Nora,
  };

  private primeng: PrimeNG = inject(PrimeNG);
  private document: Document = inject(DOCUMENT);
  private themeStorage: StorageService = inject(StorageService);

  private themeStateSubject: BehaviorSubject<ThemeState> = new BehaviorSubject<ThemeState>(
    this.defaultThemeState,
  );
  themeState$: Observable<ThemeState> = this.themeStateSubject.asObservable();

}