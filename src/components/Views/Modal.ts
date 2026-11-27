import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';

interface IModal {
  content: HTMLElement;
  isOpen: boolean;
}
export class Modal extends Component<IModal> {
protected contentElement: HTMLElement;
  protected closeButton: HTMLButtonElement;

  constructor(protected container: HTMLElement, protected events: IEvents) {
    super(container)
    this.contentElement = ensureElement<HTMLElement>('.modal__content', container);
    this.closeButton = ensureElement<HTMLButtonElement>('.modal__close', container);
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