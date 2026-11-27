import type { IProduct } from '../../types';
import { Card } from './Card';
import { categoryMap } from '../../utils/constants';
import { ensureElement } from '../../utils/utils';

export class CardPreview extends Card<Omit<IProduct, 'price'> & { price: string; imageAlt: string; buttonText: string; buttonDisabled: boolean }> {
  protected imageElement: HTMLImageElement;
  protected categoryElement: HTMLElement;
  protected descriptionElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;

  constructor(container: HTMLElement, onClick: () => void) {
    super(container);
    this.imageElement = ensureElement<HTMLImageElement>('.card__image', container);
    this.categoryElement = ensureElement<HTMLElement>('.card__category', container);
    this.descriptionElement = ensureElement<HTMLElement>('.card__text', container);
    this.buttonElement = ensureElement<HTMLButtonElement>('.card__button', container);
    this.buttonElement.addEventListener('click', onClick);
  }
  set image(value: string) {
    this.setImage(this.imageElement, value);
  }
  set imageAlt(value: string) {
    this.imageElement.alt = value;
  }

  set category(value: string) {
    this.categoryElement.textContent = value;
    const categoryClass = categoryMap[value as keyof typeof categoryMap];
    this.categoryElement.className = categoryClass
    ? `card__category ${categoryClass}`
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