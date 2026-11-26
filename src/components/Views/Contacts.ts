import type { IBuyer } from '../../types';
import { Form } from './Form';
import type { IEvents } from '../base/Events';

export class Contacts extends Form<Partial<IBuyer>> {
  protected emailInput: HTMLInputElement;
  protected phoneInput: HTMLInputElement;
  constructor(container: HTMLFormElement, events: IEvents) {
    super(container, events);
    this.emailInput = container.querySelector('input[name="email"]')!;
    this.phoneInput = container.querySelector('input[name="phone"]')!;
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