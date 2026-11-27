import { IProduct } from '../../types';
import { IEvents } from '../base/Events';

export class ProductCatalogModel {
    protected products: IProduct[] = [];
    protected preview: IProduct | null = null;

    constructor(protected events: IEvents) {}

    setProducts(products: IProduct[]): void {
        this.products = products;
        this.events.emit('catalog:changed');
    }
    getProducts(): IProduct[] {
        return this.products;
    }
    getProductById(id: string): IProduct | undefined {
        return this.products.find((product) => product.id === id);
    }
    setPreview(product: IProduct): void {
        this.preview = product;
        this.events.emit('preview:changed');
    }
    getPreview(): IProduct | null {
        return this.preview;
    }
}