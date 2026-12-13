import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'plural',
})
export class PluralPipe implements PipeTransform {

  transform(count: number | string, forOne: string, forFew: string, forMany: string): string {
    const num = Number(count);
    if(Number.isNaN(num)) {
      return '';
    }

    const lastDigit = num % 10;
    const lastTwoDigits = num % 100;

    if(lastTwoDigits >= 11 && lastTwoDigits <= 14) {
      return forMany;
    } else if(lastDigit === 1) {
      return forOne;
    } else if(lastDigit >= 2 && lastDigit <= 4) {
      return forFew;
    } else {
      return forMany;
    }
  }

}