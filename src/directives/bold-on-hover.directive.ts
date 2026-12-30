import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appBoldOnHover]',
})
export class BoldOnHoverDirective {

  constructor() { }

  @HostBinding('style.font-weight') textBold: string = '';

  @HostListener('mouseenter')
  onEnter(): void {
    this.textBold = 'bold';
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.textBold = '';
  }

}
