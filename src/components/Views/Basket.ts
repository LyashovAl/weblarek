import type { IEvents } from '../base/Events';

export class Basket {
  protected listElement: HTMLUListElement;
  protected priceElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;

  constructor(protected container: HTMLElement, protected events: IEvents) {
    this.listElement = container.querySelector('.basket__list')!;
    this.priceElement = container.querySelector('.basket__price')!;
    this.buttonElement = container.querySelector('.basket__button')!;
    this.buttonElement.addEventListener('click', () => {
      this.events.emit('order:open');
    });
  }
  render(items: HTMLElement[]): HTMLElement {
    this.listElement.replaceChildren(...items);
    return this.container;
  }
  set price(value: number) {
    this.priceElement.textContent = `${value} синапсов`;
  }
  set buttonDisabled(value: boolean) {
    this.buttonElement.disabled = value;
  }
}