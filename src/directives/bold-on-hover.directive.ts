import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appBoldOnHover]',
})
export class BoldOnHoverDirective {

  constructor() { }

  @HostBinding('style.font-weight') textBold: string = 'normal';

  @HostListener('mouseenter')
  onEnter() {
    this.textBold = 'bold';
  }

  @HostListener('mouseleave')
  onLeave() {
    this.textBold = 'normal';
  }

}
