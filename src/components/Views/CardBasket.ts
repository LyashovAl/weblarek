import type { IProduct } from '../../types';
import { Card } from './Card';
import type { IEvents } from '../base/Events';

export class CardBasket extends Card<IProduct & { index: number }> {
  protected indexElement: HTMLElement;
  protected deleteButton: HTMLButtonElement;
  constructor(container: HTMLElement, protected events: IEvents) {
    super(container);
    this.indexElement = container.querySelector('.basket__item-index')!;
    this.deleteButton = container.querySelector('.basket__item-delete')!;
    this.deleteButton.addEventListener('click', () => {
      this.events.emit('basket:remove', {
        id: this._id
      });
    });
  }
  set index(value: number) {
    this.indexElement.textContent = String(value);
  }
}