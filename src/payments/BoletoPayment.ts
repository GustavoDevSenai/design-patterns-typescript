import type { Payment } from "./Payment.js";

export class BoletoPayment implements Payment{
    pay(amount: number): void {
        console.log(`Boleto gerado: R$ ${amount}`)
    }
}