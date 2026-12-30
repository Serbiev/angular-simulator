import { Directive, HostBinding, HostListener, Input, OnDestroy } from '@angular/core';
import { IGradientConfiguration } from '../interfaces/IGradientConfiguration';

@Directive({
  selector: '[appGradientBorder]',
})
export class GradientBorderDirective implements OnDestroy {

  @Input() gradientConfiguration: IGradientConfiguration = {};

  private timerId: ReturnType<typeof setTimeout> | null = null;

  constructor() { }

  @HostBinding('class.active-border') isBorderActive: boolean = false;

  @HostBinding('style.--gradient-colors')
  get colors(): string {
    return (this.gradientConfiguration.colors ?? ['red', 'green']).join(', ');
  }

  @HostBinding('style.--border-width')
  get thickness(): string {
    return `${this.gradientConfiguration.thickness ?? 2}px`;
  }

  @HostListener('mouseenter')
  onEnter(): void {
    const delay: number = this.gradientConfiguration.delay ?? 1000;
    this.timerId = setTimeout(() => {
      this.isBorderActive = true;
    }, delay);
  }

  @HostListener('mouseleave')
  onLeave(): void {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
    }
    this.isBorderActive = false;
  }

  ngOnDestroy(): void {
    this.onLeave();
  }

}
