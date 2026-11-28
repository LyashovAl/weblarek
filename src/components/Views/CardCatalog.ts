import type { IProduct } from '../../types';
import { Card } from './Card';
import { categoryMap } from '../../utils/constants';
import { ensureElement } from '../../utils/utils';

function isCategoryKey(value: string): value is keyof typeof categoryMap {
  return Object.hasOwn(categoryMap, value);
}
type TCardCatalogState = Pick<IProduct, 'title' | 'image' | 'category'> & { price: string; imageAlt: string };
export class CardCatalog extends Card<TCardCatalogState> {
  protected imageElement: HTMLImageElement;
  protected categoryElement: HTMLElement;

  constructor(container: HTMLElement, onClick: () => void) {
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
    const modifier = isCategoryKey(value) ? categoryMap[value] : undefined;
    this.categoryElement.className = modifier
    ? `card__category ${modifier}`
    : 'card__category';
  }
}