import './scss/styles.scss';
import type { TPayment } from './types';
import type { IBuyer } from './types';
import type { IOrderRequest } from './types';
import { API_URL, CDN_URL  } from './utils/constants';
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
const catalog = new ProductCatalogModel(events);
const cart = new CartModel(events);
const buyer = new BuyerModel(events);
let isPending = false;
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
const previewCard = new CardPreview(
    cloneTemplate<HTMLElement>('#card-preview'),
    events
);
events.on('catalog:changed', () => {
    const cards = catalog.getProducts().map((product) => {
        const card = new CardCatalog(
            cloneTemplate<HTMLElement>('#card-catalog'),
            events,
            product.id
        );
        return card.render({
            title: product.title,
            price: product.price === null
            ? 'Недоступно'
            : `${product.price} синапсов`,
            image: `${CDN_URL}${product.image}`,
            imageAlt: product.title,
            category: product.category
        })
    });
    gallery.render({
        cards
    });
});
events.on('card:select', (data: { id: string }) => {
    const product = catalog.getProductById(data.id);
    if (product) {
        catalog.setPreview(product);
    }
});
events.on('preview:changed', () => {
    const product = catalog.getPreview();
    if (product) {
        modal.content = previewCard.render({
            title: product.title,
            price: product.price === null
            ? 'Недоступно'
            : `${product.price} синапсов`,
            image: `${CDN_URL}${product.image}`,
            imageAlt: product.title,
            category: product.category,
            description: product.description,
            buttonText: product.price === null
            ? 'Недоступно'
            : cart.hasProduct(product.id)
            ? 'Удалить из корзины'
            : 'Купить',
            buttonDisabled: product.price === null
        });
        modal.isOpen = true;
    }
});
events.on('card:click', () => {
    const product = catalog.getPreview();
    if (product && product.price !== null) {
        if (cart.hasProduct(product.id)) {
            cart.removeProduct(product);
        } else {
            cart.addProduct(product);
        }
    }
    modal.isOpen = false;
});
events.on('cart:changed', () => {
    const items = cart.getItems().map((product, index) => {
        const card = new CardBasket(
            cloneTemplate<HTMLElement>('#card-basket'),
            events,
            product.id
        );
        return card.render({
            title: product.title,
            price: product.price === null
            ? 'Недоступно'
            : `${product.price} синапсов`,
            index: index + 1
        });
    });
    basketView.render({
        items,
        price: cart.getTotal(),
        buttonDisabled: cart.getCount() === 0
    });
    header.render({
        counter: cart.getCount()
    });
});
events.on('basket:delete', (data: { id: string }) => {
    const product = catalog.getProductById(data.id);
    if (product) {
        cart.removeProduct(product);
    }
});
events.on('basket:open', () => {
    modal.content = basketView.render();
    modal.isOpen = true
});
events.on('modal:close', () => {
    modal.isOpen = false;
});
events.on('success:close', () => {
    modal.isOpen = false;
});
events.on('order:open', () => {
    modal.render({
        content: order.render(),
        isOpen: true
    });
});
events.on('order:payment', (data: { payment: TPayment }) => {
    buyer.setBuyer(data);
});
events.on('order:change', (data: { address: string }) => {
    buyer.setBuyer(data);
});
events.on('buyer:changed', () => {
    const data = buyer.getBuyer();
    const errors = buyer.validate();
    const orderErrors = [errors.payment, errors.address].filter(Boolean);
    order.render({
        payment: data.payment,
        address: data.address,
        buttonDisabled: orderErrors.length > 0,
        errors: orderErrors.join('; ')
    });
});
events.on('buyer:pending', (data: { isPending: boolean }) => {
    isPending = data.isPending;
    const errors = buyer.validate();
    const contactsErrors = [errors.email, errors.phone].filter(Boolean);
    contacts.buttonDisabled = contactsErrors.length > 0 || isPending;
});
events.on('order:submit', () => {
    modal.render({
        content: contacts.render(),
        isOpen: true
    });
});
events.on('contacts:change', (data: Partial<IBuyer>) => {
    buyer.setBuyer(data);
});
events.on('buyer:changed', () => {
    const data = buyer.getBuyer();
    const errors = buyer.validate();
    const contactsErrors = [errors.email, errors.phone].filter(Boolean);
    contacts.render({
        email: data.email,
        phone: data.phone,
        buttonDisabled: contactsErrors.length > 0 || isPending,
        errors: contactsErrors.join('; ')
    });
});
events.on('contacts:submit', () => {
    const buyerData = buyer.getBuyer();
    if (buyerData.payment !== null) {
        const orderData: IOrderRequest = {
            ...buyerData,
            payment: buyerData.payment,
            total: cart.getTotal(),
            items: cart.getItems().map((item) => item.id)
        };
        buyer.setPending(true);
        larekApi.order(orderData)
        .then((result) => {
            modal.render({
                content: success.render({ total: result.total }),
                isOpen: true
            });
            cart.clear();
            buyer.clear();
        })
        .catch((error) => {
            console.error('Ошибка оформления заказа:', error);
        })
        .finally(() => {
            buyer.setPending(false);
        });
    }
});
cart.clear();
buyer.clear();
larekApi.getProductList()
    .then((data) => {
        catalog.setProducts(data.items);
    })
    .catch((error) => {
        console.error('Ошибка получения каталога:', error);
    });