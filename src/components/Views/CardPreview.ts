import type { IProduct } from '../../types';
import { Card } from './Card';
import { categoryMap, CDN_URL } from '../../utils/constants';
import type { IEvents } from '../base/Events';

export class CardPreview extends Card<IProduct> {
  protected imageElement: HTMLImageElement;
  protected categoryElement: HTMLElement;
  protected descriptionElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;

  constructor(container: HTMLElement, protected events: IEvents) {
    super(container);
    this.imageElement = container.querySelector('.card__image')!;
    this.categoryElement = container.querySelector('.card__category')!;
    this.descriptionElement = container.querySelector('.card__text')!;
    this.buttonElement = container.querySelector('.card__button')!;
    this.buttonElement.addEventListener('click', () => {
  this.events.emit('card:buy', {
    id: this._id});
  });
  }
  set image(value: string) {
    this.setImage(this.imageElement, `${CDN_URL}/${value}`, this.titleElement.textContent ?? undefined);
  }

  set category(value: string) {
    this.categoryElement.textContent = value;
    this.categoryElement.className = `card__category ${categoryMap[value as keyof typeof categoryMap]}`;
  }
  set description(value: string) {
    this.descriptionElement.textContent = value;
  }

  set buttonText(value: string) {
    this.buttonElement.textContent = value;
  }
  set buttonDisabled(value: boolean) {
    this.buttonElement.disabled = value;
  }
}