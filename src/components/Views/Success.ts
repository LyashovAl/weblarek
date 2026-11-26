import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';

export class Success extends Component<{ total: number }> {
  protected descriptionElement: HTMLElement;
  protected closeButton: HTMLButtonElement;

  constructor(container: HTMLElement, protected events: IEvents) {
    super(container);
    this.descriptionElement = container.querySelector('.order-success__description')!;
    this.closeButton = container.querySelector('.order-success__close')!;
    this.closeButton.addEventListener('click', () => {
      this.events.emit('success:close');
    })
  }
  set total(value: number) {
    this.descriptionElement.textContent = `Списано ${value} синапсов`;
  }
}