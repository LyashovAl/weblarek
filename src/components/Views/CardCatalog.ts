import type { IProduct } from '../../types';
import { Card } from './Card';
import { categoryMap, CDN_URL } from '../../utils/constants';
import type { IEvents } from '../base/Events';

export class CardCatalog extends Card<IProduct> {
  protected imageElement: HTMLImageElement;
  protected categoryElement: HTMLElement;

  constructor(container: HTMLElement, protected events: IEvents) {
    super(container);
    this.imageElement = container.querySelector('.card__image')!;
    this.categoryElement = container.querySelector('.card__category')!;
    this.container.addEventListener('click', () => {
      this.events.emit('card:select', {
        id: this._id
      });
    });
  }
  set image(value: string) {
    this.setImage(this.imageElement, `${CDN_URL}/${value}`, this.titleElement.textContent ?? undefined);
  }

  set category(value: string) {
    this.categoryElement.textContent = value;
    this.categoryElement.className = `card__category ${categoryMap[value as keyof typeof categoryMap]}`;
  }
}