import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';

export class Form<T> extends Component<T> {
  protected submitButton: HTMLButtonElement;
  protected errorsElement: HTMLElement;

  constructor(container: HTMLFormElement, protected events: IEvents) {
    super(container);
    this.submitButton = container.querySelector('button[type="submit"]')!;
    this.errorsElement = container.querySelector('.form__errors')!;
    this.container.addEventListener('submit', (event) => {
      event.preventDefault();
      this.events.emit(`${container.name}:submit`);
    });
  }
  set valid(value: boolean) {
    this.submitButton.disabled = !value;
  }
  set errors(value: string) {
    this.errorsElement.textContent = value;
  }
}