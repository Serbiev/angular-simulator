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
    return digits;
  }

}