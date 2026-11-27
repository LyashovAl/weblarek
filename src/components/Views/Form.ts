import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
interface IForm {
  valid: boolean;
  errors: string;
  submitting: boolean;
}
export class Form<T> extends Component<T & IForm> {
  protected submitButton: HTMLButtonElement;
  protected errorsElement: HTMLElement;
  protected isValid = false;
  protected isSubmitting = false;

  constructor(container: HTMLFormElement, protected events: IEvents) {
    super(container);
    this.submitButton = ensureElement<HTMLButtonElement>('button[type="submit"]', container);
    this.errorsElement = ensureElement<HTMLElement>('.form__errors', container);
    this.container.addEventListener('submit', (event) => {
      event.preventDefault();
      this.events.emit(`${container.name}:submit`);
    });
  }
  set valid(value: boolean) {
    this.isValid = value;
    this.submitButton.disabled = !this.isValid || this.isSubmitting;
  }
  set errors(value: string) {
    this.errorsElement.textContent = value;
  }
  set submitting(value: boolean) {
    this.isSubmitting = value;
    this.submitButton.disabled = !this.isValid || this.isSubmitting;
  }
}