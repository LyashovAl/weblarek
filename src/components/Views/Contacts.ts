import type { IBuyer } from '../../types';
import { Form } from './Form';
import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
export class Contacts extends Form<Pick<IBuyer, 'email' | 'phone'>> {
  protected emailInput: HTMLInputElement;
  protected phoneInput: HTMLInputElement;
  constructor(container: HTMLFormElement, events: IEvents) {
    super(container, events);
    this.emailInput = ensureElement<HTMLInputElement>('input[name="email"]', container);
    this.phoneInput = ensureElement<HTMLInputElement>('input[name="phone"]', container);
    this.emailInput.addEventListener('input', () => {
      this.events.emit('contacts:change', {
        email: this.emailInput.value
      });
    });
    this.phoneInput.addEventListener('input', () => {
      this.events.emit('contacts:change', {
        phone: this.phoneInput.value
      });
    });
  }
  set email(value: string) {
    this.emailInput.value = value;
  }
  set phone(value: string) {
    this.phoneInput.value = value;
  }
}