import type { IEvents } from '../base/Events';

export class Modal {
protected contentElement: HTMLElement;
  protected closeButton: HTMLButtonElement;

  constructor(protected container: HTMLElement, protected events: IEvents) {
    this.contentElement = container.querySelector('.modal__content')!;
    this.closeButton = container.querySelector('.modal__close')!;
    this.closeButton.addEventListener('click', () => {
      this.events.emit('modal:close');
    });
    this.container.addEventListener('click', (event) => {
      if (event.target === this.container) {
        this.events.emit('modal:close');
      }
    })
  }
  set content(value: HTMLElement) {
    this.contentElement.replaceChildren(value);
  }
  set isOpen(value: boolean) {
    this.container.classList.toggle('modal_active', value);
  }
}