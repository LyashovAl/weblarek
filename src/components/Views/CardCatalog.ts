import type { IProduct } from '../../types';
import { Card } from './Card';
import { categoryMap } from '../../utils/constants';import { ensureElement } from '../../utils/utils';

export class CardCatalog extends Card<Omit<IProduct, 'price'> & { price: string; imageAlt: string }> {
  protected imageElement: HTMLImageElement;
  protected categoryElement: HTMLElement;

  constructor(container: HTMLElement,  onClick: () => void) {
    super(container);
    this.imageElement = ensureElement<HTMLImageElement>('.card__image', container);
    this.categoryElement = ensureElement<HTMLElement>('.card__category', container);
    this.container.addEventListener('click', onClick);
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
}