import type { IEvents } from '../base/Events';

export class Header {
  protected counterElement: HTMLElement;
  protected basketButton: HTMLButtonElement;

  constructor(container: HTMLElement, protected events: IEvents) {
    this.counterElement = container.querySelector('.header__basket-counter')!;
    this.basketButton = container.querySelector('.header__basket')!;
    this.basketButton.addEventListener('click', () => {
      this.events.emit('basket:open');
    });
  }
  set counter(value: number) {
    this.counterElement.textContent = String(value);
  }
}