import type { IProduct } from '../../types';
import { Card } from './Card';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';

type TCardBasketState = Pick<IProduct, 'title'> & { price: string; index: number};
export class CardBasket extends Card<TCardBasketState> {
  protected indexElement: HTMLElement;
  protected deleteButton: HTMLButtonElement;
  constructor(container: HTMLElement,  protected events: IEvents, protected id: string) {
    super(container);
    this.indexElement = ensureElement<HTMLElement>('.basket__item-index', container);
    this.deleteButton = ensureElement<HTMLButtonElement>('.basket__item-delete', container);
    this.deleteButton.addEventListener('click', () => {
      this.events.emit('basket:delete', { id: this.id });
    });
  }
  set index(value: number) {
    this.indexElement.textContent = String(value);
  }
}