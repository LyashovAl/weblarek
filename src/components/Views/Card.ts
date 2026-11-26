import { Component } from '../base/Component';

export abstract class Card<T> extends Component<T> {
  protected titleElement: HTMLElement;
  protected priceElement: HTMLElement;
  protected _id!: string;

  protected constructor(container: HTMLElement) {
    super(container);
    this.titleElement = container.querySelector('.card__title')!;
    this.priceElement = container.querySelector('.card__price')!;
  }

  set title(value: string) {
    this.titleElement.textContent = value;
  }

  set price(value: number | null) {
    this.priceElement.textContent = value ? `${value} синапсов` : 'Бесценно';
  }

  set id(value: string) {
    this._id = value;
  }
}
