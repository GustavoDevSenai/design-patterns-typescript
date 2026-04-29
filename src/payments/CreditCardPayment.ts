import type { Payment } from "./Payment.js";

export class CreditCardPayment implements Payment{
    pay(amount: number): void {
        console.log(`Pagamento no cartão: R$ ${amount}`)
    }
}