import { Directive, HostBinding, HostListener, Input } from '@angular/core';
import { IGradientConfiguration } from '../interfaces/IGradientConfiguration';

@Directive({
  selector: '[appGradientBorder]',
})
export class GradientBorderDirective {

  @Input() gradientConfiguration: IGradientConfiguration = {};

  constructor() { }

  @HostBinding('class.active-border') isBorderActive: boolean = false;

  @HostListener('mouseenter')
  onEnter() {
    this.isBorderActive = true;
  }

  @HostListener('mouseleave')
  onLeave() {
    this.isBorderActive = false;
  }

}
