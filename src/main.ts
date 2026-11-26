import './scss/styles.scss';
import type { TPayment } from './types';
import type { IBuyer } from './types';
import type { IOrderRequest } from './types';
import { API_URL } from './utils/constants';
import { ensureElement, cloneTemplate } from './utils/utils';
import { Api } from './components/base/Api';
import { EventEmitter } from './components/base/Events';
import { ProductCatalogModel } from './components/Models/ProductCatalogModel';
import { CartModel } from './components/Models/CartModel';
import { BuyerModel } from './components/Models/BuyerModel';
import { LarekApi } from './components/LarekApi';
import { Header } from './components/Views/Header';
import { Gallery } from './components/Views/Gallery';
import { CardCatalog } from './components/Views/CardCatalog';
import { CardPreview } from './components/Views/CardPreview';
import { Basket } from './components/Views/Basket';
import { CardBasket } from './components/Views/CardBasket';
import { Modal } from './components/Views/Modal';
import { Order } from './components/Views/Order';
import { Contacts } from './components/Views/Contacts';
import { Success } from './components/Views/Success';

const events = new EventEmitter();
const catalog = new ProductCatalogModel();
const cart = new CartModel();
const buyer = new BuyerModel();
const api = new Api(API_URL);
const larekApi = new LarekApi(api);
const galleryElement = ensureElement<HTMLElement>('.gallery');
const headerElement = ensureElement<HTMLElement>('.header');
const modalElement = ensureElement<HTMLElement>('#modal-container');
const gallery = new Gallery(galleryElement);
const header = new Header(headerElement, events);
const basketElement = cloneTemplate<HTMLElement>('#basket');
const basketView = new Basket(basketElement, events);
const modal = new Modal(modalElement, events);
const order = new Order(cloneTemplate<HTMLFormElement>('#order'), events);
const contacts = new Contacts(cloneTemplate<HTMLFormElement>('#contacts'), events);
const success = new Success(cloneTemplate<HTMLElement>('#success'), events);
let previewCard: CardPreview | null = null;
events.on('catalog:changed', () => {
    const cards = catalog.getProducts().map((product) => {
        const card = new CardCatalog(
            cloneTemplate<HTMLElement>('#card-catalog'),
            events
        );
        return card.render(product)
    });
    gallery.render(cards)
});
events.on('card:select', (data: { id: string }) => {
    const product = catalog.getProductById(data.id);
  if (product) {
    catalog.setPreview(product);
    events.emit('preview:changed');
  }
});
events.on('preview:changed', () => {
    const product = catalog.getPreview();
    if (product) {
        previewCard = new CardPreview(
            cloneTemplate<HTMLElement>('#card-preview'),
            events
        );
        modal.content = previewCard.render(product);
        previewCard.buttonDisabled = product.price === null;
        previewCard.buttonText = cart.hasProduct(product.id)
        ? 'Удалить из корзины'
        : 'В корзину';
        modal.isOpen = true;
    }
});
events.on('card:buy', (data: { id: string }) => {
    const product = catalog.getProductById(data.id);
    if (product && product.price !== null) {
        if (cart.hasProduct(data.id)) {
            cart.removeProduct(product);
        } else {
            cart.addProduct(product);
        }
        events.emit('cart:changed');
    }
});
events.on('cart:changed', () => {
    const items = cart.getItems().map((product, index) => {
        const card = new CardBasket(
            cloneTemplate<HTMLElement>('#card-basket'),
            events
        );
        return card.render({
            ...product,
            index: index + 1
        });
    });
    basketView.render(items);
    basketView.price = cart.getTotal();
    basketView.buttonDisabled = cart.getCount() === 0;
    header.counter = cart.getCount();
    if (previewCard) {
        const product = catalog.getPreview();
        if (product) {
            previewCard.buttonText = cart.hasProduct(product.id)
            ? 'Удалить из корзины'
            : 'В корзину';
        }
    }
});
events.on('basket:open', () => {
    basketView.price = cart.getTotal();
    basketView.buttonDisabled = cart.getCount() === 0;
    modal.content = basketView.render(
        cart.getItems().map((product, index) => {
            const card = new CardBasket(
                cloneTemplate<HTMLElement>('#card-basket'),
                events
            );
            return card.render({
                ...product,
                index: index + 1
            });
        })
    );
    modal.isOpen = true
});
events.on('basket:remove', (data: { id: string }) => {
    const product = cart.getItems().find((item) => item.id === data.id);
    if (product) {
        cart.removeProduct(product);
        events.emit('cart:changed')
    }
});
events.on('modal:close', () => {
    modal.isOpen = false;
});
events.on('success:close', () => {
    modal.isOpen = false;
});
events.on('order:open', () => {
    const data = buyer.getBuyer();
    modal.content = order.render({
        payment: data.payment ?? undefined,
        address: data.address})
    modal.isOpen = true;
});
events.on('order:payment', (data: { payment: TPayment }) => {
    buyer.setBuyer(data);
    events.emit('buyer:changed')
});
events.on('order:change', (data: { address: string }) => {
    buyer.setBuyer(data);
    events.emit('buyer:changed');
});
events.on('buyer:changed', () => {
    const data = buyer.getBuyer();
    if (data.payment) {
        order.payment = data.payment;
    }
    const errors = buyer.validate();
    const orderErrors = [errors.payment, errors.address].filter(Boolean);
    order.valid = orderErrors.length === 0;
    order.errors = orderErrors.join('; ');
});
events.on('order:submit', () => {
    const errors = buyer.validate();
    const orderErrors = [errors.payment, errors.address].filter(Boolean);
    if (orderErrors.length === 0) {
        const data = buyer.getBuyer();
        modal.content = contacts.render({
            email: data.email,
            phone: data.phone
        });
    }
});
events.on('contacts:change', (data: Partial<IBuyer>) => {
    buyer.setBuyer(data);
    events.emit('buyer:changed');
});
events.on('buyer:changed', () => {
    const errors = buyer.validate();
    const contactsErrors = [errors.email, errors.phone].filter(Boolean);
    contacts.valid = contactsErrors.length === 0;
    contacts.errors = contactsErrors.join('; ');
});
events.on('contacts:submit', () => {
    const errors = buyer.validate();
    if (Object.keys(errors).length === 0) {
        const buyerData = buyer.getBuyer();
        if (buyerData.payment !== null) {
            const orderData: IOrderRequest = {
                ...buyerData,
                payment: buyerData.payment,
                total: cart.getTotal(),
                items: cart.getItems().map((item) => item.id)
            };
            larekApi.order(orderData)
            .then((result) => {
                modal.content = success.render({
                    total: result.total
                });
                cart.clear();
                events.emit('cart:changed');
                buyer.clear();
                events.emit('buyer:changed');
            })
            .catch((error) => {
                console.error('Ошибка оформления заказа:', error);
            });
        }
    }
});
larekApi.getProductList()
    .then((data) => {
        catalog.setProducts(data.items);
        events.emit('catalog:changed');
    })
    .catch((error) => {
        console.error('Ошибка получения каталога:', error);
    });