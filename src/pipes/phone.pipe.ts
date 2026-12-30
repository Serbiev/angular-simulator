import { Pipe, PipeTransform } from '@angular/core';

type PhoneFormat = 'compact' | 'international' | 'national' | 'masked';

@Pipe({
  name: 'phone',
})
export class PhonePipe implements PipeTransform {

  transform(phone: string, format: PhoneFormat): string {
    const parts = phone.split('x');
    const digits = parts[0].replace(/\D/g, '');
    if (digits.length < 10) {
      return phone;
    }

    const country = digits.slice(0, -10);
    const main = digits.slice(-10);

    const operatorCode = main.slice(0, 3);
    const middle = main.slice(3, 6);
    const pairOne = main.slice(6, 8);
    const pairTwo = main.slice(8, 10);

    if (format === 'compact') {
      return `+${digits}`;
    }
    if (format === 'international') {
      return `+${country} ${operatorCode} ${middle} ${pairOne} ${pairTwo}`;
    }
    if (format === 'national') {
      return `${operatorCode} ${middle} ${pairOne} ${pairTwo}`;
    }
    if (format === 'masked') {
      return `+${country} ${operatorCode} ${middle.replace(/\d/g, '*')} ${pairOne.replace(/\d/g, '*')} ${pairTwo}`;
    }
    return digits;
  }

}