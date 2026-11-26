export class Gallery {
  constructor(protected container: HTMLElement) {
  }
  render(cards: HTMLElement[]): HTMLElement {
    this.container.replaceChildren(...cards);
    return this.container;
  }
}