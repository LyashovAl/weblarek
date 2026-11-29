import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';

interface ICardState {
  title: string;
  price: string;
}
export abstract class Card<T extends ICardState> extends Component<T> {
  protected titleElement: HTMLElement;
  protected priceElement: HTMLElement;

  protected constructor(container: HTMLElement) {
    super(container);
    this.titleElement = ensureElement<HTMLElement>('.card__title', container);
    this.priceElement = ensureElement<HTMLElement>('.card__price', container);
  }

  set title(value: string) {
    this.titleElement.textContent = value;
  }

  set price(value: string) {
    this.priceElement.textContent = value;
  }
}
