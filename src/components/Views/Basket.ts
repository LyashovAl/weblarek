import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';
interface IBasket {
  items: HTMLElement[];
  price: number;
  buttonDisabled: boolean;
}
export class Basket extends Component<IBasket> {
  protected listElement: HTMLUListElement;
  protected priceElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;

  constructor( protected container: HTMLElement, protected events: IEvents) {
    super(container);
    this.listElement = ensureElement<HTMLUListElement>('.basket__list', container);
    this.priceElement = ensureElement<HTMLElement>('.basket__price', container);
    this.buttonElement = ensureElement<HTMLButtonElement>('.basket__button', container);
    this.buttonElement.addEventListener('click', () => {
      this.events.emit('order:open');
    });
  }
  set items(items: HTMLElement[]) {
    this.listElement.replaceChildren(...items);
  }
  set price(value: number) {
    this.priceElement.textContent = `${value} синапсов`;
  }
  set buttonDisabled(value: boolean) {
    this.buttonElement.disabled = value;
  }
}