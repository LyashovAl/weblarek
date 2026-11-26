import type { IBuyer, TPayment } from '../../types';
import { Form } from './Form';
import type { IEvents } from '../base/Events';

export class Order extends Form<Partial<IBuyer>> {
  protected cardButton: HTMLButtonElement;
  protected cashButton: HTMLButtonElement;
  protected addressInput: HTMLInputElement;

  constructor(container: HTMLFormElement, events: IEvents) {
    super(container, events);
    this.cardButton = container.querySelector('button[name="card"]')!;
    this.cashButton = container.querySelector('button[name="cash"]')!;
    this.addressInput = container.querySelector('input[name="address"]')!;
    this.cardButton.addEventListener('click', () => {
      this.events.emit('order:payment', { payment: 'card' });
    });
    this.cashButton.addEventListener('click', () => {
      this.events.emit('order:payment', { payment: 'cash' });
    });
    this.addressInput.addEventListener('input', () => {
      this.events.emit('order:change', {
        address: this.addressInput.value
      });
    });
  }

  set payment(value: TPayment) {
    this.cardButton.classList.toggle('button_alt-active', value === 'card');
    this.cashButton.classList.toggle('button_alt-active', value === 'cash');
  }
  set address(value: string) {
    this.addressInput.value = value;
  }
}