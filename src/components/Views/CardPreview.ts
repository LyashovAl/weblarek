import type { IProduct } from '../../types';
import { Card } from './Card';
import { categoryMap } from '../../utils/constants';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';

function isCategoryKey(value: string): value is keyof typeof
categoryMap {
  return Object.hasOwn(categoryMap, value);
}
type TCardPreviewState = Pick<IProduct, 'title' | 'image' | 'category' | 'description'> & { price: string; imageAlt: string; buttonText: string; buttonDisabled: boolean };
export class CardPreview extends Card<TCardPreviewState> {
  protected imageElement: HTMLImageElement;
  protected categoryElement: HTMLElement;
  protected descriptionElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;

  constructor(container: HTMLElement, protected events: IEvents) {
    super(container);
    this.imageElement = ensureElement<HTMLImageElement>('.card__image', container);
    this.categoryElement = ensureElement<HTMLElement>('.card__category', container);
    this.descriptionElement = ensureElement<HTMLElement>('.card__text', container);
    this.buttonElement = ensureElement<HTMLButtonElement>('.card__button', container);
    this.buttonElement.addEventListener('click', () => {
      this.events.emit('card:click');
    });
  }
  set image(value: string) {
    this.setImage(this.imageElement, value);
  }
  set imageAlt(value: string) {
    this.imageElement.alt = value;
  }

  set category(value: string) {
    this.categoryElement.textContent = value;
    const modifier = isCategoryKey(value) ? categoryMap[value] : undefined;
    this.categoryElement.className = modifier
    ? `card__category ${modifier}`
    : 'card__category';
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