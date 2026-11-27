import type { IProduct } from '../../types';
import { Card } from './Card';
import { ensureElement } from '../../utils/utils';

export class CardBasket extends Card<Omit<IProduct, 'price'> & { price: string; index: number }> {
  protected indexElement: HTMLElement;
  protected deleteButton: HTMLButtonElement;
  constructor(container: HTMLElement, onDelete: () => void) {
    super(container);
    this.indexElement = ensureElement<HTMLElement>('.basket__item-index', container);
    this.deleteButton = ensureElement<HTMLButtonElement>('.basket__item-delete', container);
    this.deleteButton.addEventListener('click', onDelete);
  }
  set index(value: number) {
    this.indexElement.textContent = String(value);
  }
}