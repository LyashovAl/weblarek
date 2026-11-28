import type { IBuyer, TPayment, TBuyerErrors } from '../../types';
import type { IEvents } from '../base/Events';

export class BuyerModel {
    protected payment: TPayment | null = null;
    protected address: string = '';
    protected phone: string = '';
    protected email: string = '';
    protected isPending = false;

    constructor(protected events: IEvents) {}

    setPending(value: boolean): void {
        this.isPending = value;
        this.events.emit('buyer:pending');
    }
    setBuyer(data: Partial<IBuyer>): void {
        Object.assign(this, data);
        this.events.emit('buyer:changed');
    }
    getBuyer(): Omit<IBuyer, 'payment'> & { payment: TPayment | null } {
        return {
            payment: this.payment,
            address: this.address,
            phone: this.phone,
            email: this.email
        };
    }
    clear(): void {
        this.payment = null;
        this.address = '';
        this.phone = '';
        this.email = '';
        this.events.emit('buyer:changed');
    }
    validate(): TBuyerErrors {
        const errors: TBuyerErrors = {};
        if (!this.payment) {
            errors.payment = 'Не выбран вид оплаты';
        }
        if (!this.address.trim()) {
            errors.address = 'Укажите адрес';
        }
        if (!this.phone.trim()) {
            errors.phone = 'Укажите телефон';
        }
        if (!this.email.trim()) {
            errors.email = 'Укажите email';
        }
        return errors;
    }
    getPending(): boolean {
        return this.isPending;
    }
}