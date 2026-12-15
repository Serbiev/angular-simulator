import { Pipe, PipeTransform } from '@angular/core';

type PhoneFormat = 'compact' | 'international' | 'national' | 'masked';

@Pipe({
  name: 'phone',
})
export class PhonePipe implements PipeTransform {

  transform(phone: string, format: PhoneFormat): string {
    const digits = phone.replace(/\D/g, '');
    return digits;
  }

}