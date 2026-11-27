import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
interface IForm {
  buttonDisabled: boolean;
  errors: string;
}
export class Form<T> extends Component<T & IForm> {
  protected submitButton: HTMLButtonElement;
  protected errorsElement: HTMLElement;

  constructor(container: HTMLFormElement, protected events: IEvents) {
    super(container);
    this.submitButton = ensureElement<HTMLButtonElement>('button[type="submit"]', container);
    this.errorsElement = ensureElement<HTMLElement>('.form__errors', container);
    this.container.addEventListener('submit', (event) => {
      event.preventDefault();
      this.events.emit(`${container.name}:submit`);
    });
  }
  set errors(value: string) {
    this.errorsElement.textContent = value;
  }
  set buttonDisabled(value: boolean) {
    this.submitButton.disabled = value;
  }
}